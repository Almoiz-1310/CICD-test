/**
 * checkout.test.ts
 *
 * The Fulcrum COE portal has no e-commerce checkout — the equivalent
 * "transactional" flow that turns a user action into a persisted business
 * record is **asset submission**: POST /api/assets/submit creates the asset,
 * opens a review, writes an audit log, optionally creates a GitHub PR, and
 * notifies Slack. These tests pin that flow end-to-end at the route boundary.
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';

const prismaMock = {
  $transaction: vi.fn(async (fn: (tx: unknown) => unknown) => {
    const tx = {
      asset: {
        create: vi.fn(async ({ data }) => ({ id: 'asset-1', ...data })),
      },
      review: { create: vi.fn(async () => ({ id: 'review-1' })) },
      auditLog: { create: vi.fn(async () => ({})) },
    };
    return fn(tx);
  }),
  asset: { update: vi.fn() },
  review: { updateMany: vi.fn() },
};

const authMock = vi.fn();
const githubPrMock = vi.fn();
const slackMock = vi.fn();

vi.mock('@/lib/db', () => ({ prisma: prismaMock }));
vi.mock('@/lib/auth', () => ({
  requireSession: async () => {
    const session = await authMock();
    if (!session?.user?.id) throw new Error('UNAUTHORIZED');
    return session;
  },
}));
vi.mock('@/lib/services/github', () => ({
  createWorkflowPullRequest: (...args: unknown[]) => githubPrMock(...args),
}));
vi.mock('@/lib/services/slack', () => ({
  notifySlack: (...args: unknown[]) => slackMock(...args),
}));

beforeEach(() => {
  authMock.mockReset();
  githubPrMock.mockReset();
  slackMock.mockReset();
  prismaMock.asset.update.mockReset();
  prismaMock.review.updateMany.mockReset();
});

const validBody = {
  name: 'Slack Digest',
  type: 'business_artifact',
  purpose: 'Summarize threads each morning',
  systemsTouched: ['Slack'],
  credentialsRequired: 'Slack token',
  manualTimeMinutesPerRun: 10,
  estimatedRunsPerWeek: 5,
  departmentId: 'dept-1',
  ownerContact: 'gabe.s@fulcrum.test',
  contextDoc: '# context\nWhy',
  testingReportDoc: '# testing\nResults',
  toolUsed: 'Claude',
};

function buildReq(body: unknown) {
  return new Request('http://localhost/api/assets/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  }) as unknown as import('next/server').NextRequest;
}

describe('POST /api/assets/submit — happy path', () => {
  it('creates an asset + review + audit log and returns the submission id', async () => {
    authMock.mockResolvedValue({
      user: { id: 'u-1', email: 'e@f.test', role: 'employee' },
    });

    const { POST } = await import('@/app/api/assets/submit/route');
    const res = await POST(buildReq(validBody));

    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.submissionId).toBe('asset-1');
    expect(body.githubPrUrl).toBeNull();
    expect(prismaMock.$transaction).toHaveBeenCalled();
    expect(slackMock).toHaveBeenCalledWith(
      expect.stringContaining('Slack Digest')
    );
  });
});

describe('POST /api/assets/submit — validation', () => {
  it('rejects unauthenticated callers with 401', async () => {
    authMock.mockResolvedValue(null);
    const { POST } = await import('@/app/api/assets/submit/route');
    const res = await POST(buildReq(validBody));
    expect(res.status).toBe(401);
  });

  it('returns 400 when required fields are missing', async () => {
    authMock.mockResolvedValue({ user: { id: 'u-1' } });
    const { POST } = await import('@/app/api/assets/submit/route');
    const res = await POST(buildReq({ ...validBody, name: undefined }));
    expect(res.status).toBe(400);
    await expect(res.json()).resolves.toEqual({
      error: 'Missing required fields',
    });
  });

  it('returns 400 when context.md is empty', async () => {
    authMock.mockResolvedValue({ user: { id: 'u-1' } });
    const { POST } = await import('@/app/api/assets/submit/route');
    const res = await POST(buildReq({ ...validBody, contextDoc: '   ' }));
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.error).toContain('context.md');
  });

  it('returns 400 when testing-report.md is empty', async () => {
    authMock.mockResolvedValue({ user: { id: 'u-1' } });
    const { POST } = await import('@/app/api/assets/submit/route');
    const res = await POST(buildReq({ ...validBody, testingReportDoc: '' }));
    expect(res.status).toBe(400);
  });
});

describe('POST /api/assets/submit — n8n_workflow side effects', () => {
  const n8nBody = {
    ...validBody,
    type: 'n8n_workflow',
    n8nWorkflowJson: {
      nodes: [
        { name: 'Trigger', type: 'manual' },
        { name: 'Slack', type: 'slack' },
      ],
      connections: {},
    },
  };

  it('opens a GitHub PR and persists githubPrUrl on the asset and review', async () => {
    authMock.mockResolvedValue({
      user: { id: 'u-1', email: 'e@f.test', role: 'employee' },
    });
    githubPrMock.mockResolvedValue('https://github.com/org/repo/pull/123');

    const { POST } = await import('@/app/api/assets/submit/route');
    const res = await POST(buildReq(n8nBody));

    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.githubPrUrl).toBe('https://github.com/org/repo/pull/123');
    expect(githubPrMock).toHaveBeenCalledWith(
      expect.objectContaining({
        assetName: 'Slack Digest',
        contextMd: n8nBody.contextDoc,
        testingReportMd: n8nBody.testingReportDoc,
        mermaidSource: expect.stringContaining('flowchart TD'),
      })
    );
    expect(prismaMock.asset.update).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { id: 'asset-1' },
        data: { githubPrUrl: 'https://github.com/org/repo/pull/123' },
      })
    );
  });

  it('does not throw when the GitHub PR cannot be created (returns null url)', async () => {
    authMock.mockResolvedValue({
      user: { id: 'u-1', email: 'e@f.test', role: 'employee' },
    });
    githubPrMock.mockResolvedValue(null);

    const { POST } = await import('@/app/api/assets/submit/route');
    const res = await POST(buildReq(n8nBody));

    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.githubPrUrl).toBeNull();
    expect(prismaMock.asset.update).not.toHaveBeenCalled();
  });

  it('tolerates malformed n8nWorkflowJson without rejecting the submission', async () => {
    authMock.mockResolvedValue({
      user: { id: 'u-1', email: 'e@f.test', role: 'employee' },
    });
    githubPrMock.mockResolvedValue(null);

    const { POST } = await import('@/app/api/assets/submit/route');
    const res = await POST(
      buildReq({ ...n8nBody, n8nWorkflowJson: 'not-json{{' })
    );

    expect(res.status).toBe(200);
  });
});
