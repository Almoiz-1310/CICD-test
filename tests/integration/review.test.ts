/**
 * Integration tests for the COE reviewer pipeline:
 *   POST /api/reviews/[id]/approve — approve and (for n8n) activate
 *   POST /api/reviews/[id]/reject  — request rework
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';

const prismaMock = {
  review: {
    findUnique: vi.fn(),
    update: vi.fn(async () => ({})),
  },
  reviewComment: { create: vi.fn(async () => ({})) },
  asset: { update: vi.fn(async () => ({})) },
  auditLog: { create: vi.fn(async () => ({})) },
  $transaction: vi.fn(async (ops: unknown[]) =>
    Promise.all(ops as Promise<unknown>[])
  ),
};

const authMock = vi.fn();
const activateN8nMock = vi.fn();
const slackMock = vi.fn();

vi.mock('@/lib/db', () => ({ prisma: prismaMock }));
vi.mock('@/lib/auth', () => ({
  requireRole: async (allowed: string[]) => {
    const session = await authMock();
    if (!session?.user?.id) throw new Error('UNAUTHORIZED');
    if (!allowed.includes(session.user.role)) throw new Error('FORBIDDEN');
    return session;
  },
}));
vi.mock('@/lib/services/n8n', () => ({
  activateN8nWorkflow: (...args: unknown[]) => activateN8nMock(...args),
}));
vi.mock('@/lib/services/slack', () => ({
  notifySlack: (...args: unknown[]) => slackMock(...args),
}));

beforeEach(() => {
  authMock.mockReset();
  activateN8nMock.mockReset();
  slackMock.mockReset();
  prismaMock.review.findUnique.mockReset();
  prismaMock.review.update.mockReset();
  prismaMock.reviewComment.create.mockReset();
  prismaMock.asset.update.mockReset();
  prismaMock.auditLog.create.mockReset();
});

const params = { params: Promise.resolve({ id: 'review-1' }) };

function buildReq(body: unknown) {
  return new Request('http://localhost/api/reviews/review-1/approve', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

describe('POST /api/reviews/[id]/approve', () => {
  it('rejects unauthenticated callers with 401', async () => {
    authMock.mockResolvedValue(null);
    const { POST } = await import('@/app/api/reviews/[id]/approve/route');
    const res = await POST(buildReq({}), params);
    expect(res.status).toBe(401);
  });

  it('rejects employees with 403', async () => {
    authMock.mockResolvedValue({ user: { id: 'u-1', role: 'employee' } });
    const { POST } = await import('@/app/api/reviews/[id]/approve/route');
    const res = await POST(buildReq({}), params);
    expect(res.status).toBe(403);
  });

  it('returns 404 when the review does not exist', async () => {
    authMock.mockResolvedValue({ user: { id: 'r-1', role: 'reviewer' } });
    prismaMock.review.findUnique.mockResolvedValue(null);
    const { POST } = await import('@/app/api/reviews/[id]/approve/route');
    const res = await POST(buildReq({}), params);
    expect(res.status).toBe(404);
  });

  it('blocks reviewers from approving their own asset', async () => {
    authMock.mockResolvedValue({ user: { id: 'r-1', role: 'reviewer' } });
    prismaMock.review.findUnique.mockResolvedValue({
      id: 'review-1',
      assetId: 'asset-1',
      asset: { id: 'asset-1', ownerId: 'r-1', type: 'business_artifact' },
    });
    const { POST } = await import('@/app/api/reviews/[id]/approve/route');
    const res = await POST(buildReq({}), params);
    expect(res.status).toBe(403);
    await expect(res.json()).resolves.toEqual({
      error: 'Reviewer cannot approve own asset',
    });
  });

  it('approves a non-n8n asset and marks it activated', async () => {
    authMock.mockResolvedValue({ user: { id: 'r-1', role: 'reviewer' } });
    prismaMock.review.findUnique.mockResolvedValue({
      id: 'review-1',
      assetId: 'asset-1',
      asset: {
        id: 'asset-1',
        ownerId: 'u-other',
        type: 'business_artifact',
        name: 'Doc',
      },
    });

    const { POST } = await import('@/app/api/reviews/[id]/approve/route');
    const res = await POST(buildReq({ comment: 'LGTM' }), params);

    expect(res.status).toBe(200);
    expect(prismaMock.asset.update).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { id: 'asset-1' },
        data: expect.objectContaining({ status: 'approved' }),
      })
    );
    expect(prismaMock.reviewComment.create).toHaveBeenCalled();
    expect(slackMock).toHaveBeenCalled();
  });

  it('approves an n8n asset, calls activateN8nWorkflow, and stores n8nWorkflowId on success', async () => {
    authMock.mockResolvedValue({ user: { id: 'r-1', role: 'reviewer' } });
    prismaMock.review.findUnique.mockResolvedValue({
      id: 'review-1',
      assetId: 'asset-1',
      asset: {
        id: 'asset-1',
        ownerId: 'u-other',
        type: 'n8n_workflow',
        name: 'Slack Digest',
        n8nWorkflowJson: { nodes: [] },
      },
    });
    activateN8nMock.mockResolvedValue({ ok: true, workflowId: 'wf-9' });

    const { POST } = await import('@/app/api/reviews/[id]/approve/route');
    const res = await POST(buildReq({}), params);

    expect(res.status).toBe(200);
    expect(activateN8nMock).toHaveBeenCalled();
    expect(prismaMock.asset.update).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          status: 'approved',
          n8nWorkflowId: 'wf-9',
        }),
      })
    );
  });

  it('still approves the asset and writes an audit log when n8n activation fails', async () => {
    authMock.mockResolvedValue({ user: { id: 'r-1', role: 'reviewer' } });
    prismaMock.review.findUnique.mockResolvedValue({
      id: 'review-1',
      assetId: 'asset-1',
      asset: {
        id: 'asset-1',
        ownerId: 'u-other',
        type: 'n8n_workflow',
        name: 'Slack Digest',
        n8nWorkflowJson: { nodes: [] },
      },
    });
    activateN8nMock.mockResolvedValue({ ok: false, error: 'n8n down' });

    const { POST } = await import('@/app/api/reviews/[id]/approve/route');
    const res = await POST(buildReq({}), params);

    expect(res.status).toBe(200);
    expect(prismaMock.auditLog.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ eventType: 'asset.activation_failed' }),
      })
    );
  });
});

describe('POST /api/reviews/[id]/reject', () => {
  function buildRejectReq(body: unknown) {
    return new Request('http://localhost/api/reviews/review-1/reject', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  }

  it('returns 400 when comment is missing or whitespace', async () => {
    authMock.mockResolvedValue({ user: { id: 'r-1', role: 'reviewer' } });
    const { POST } = await import('@/app/api/reviews/[id]/reject/route');
    const res = await POST(buildRejectReq({ comment: '   ' }), params);
    expect(res.status).toBe(400);
  });

  it('returns 404 when the review does not exist', async () => {
    authMock.mockResolvedValue({ user: { id: 'r-1', role: 'reviewer' } });
    prismaMock.review.findUnique.mockResolvedValue(null);
    const { POST } = await import('@/app/api/reviews/[id]/reject/route');
    const res = await POST(
      buildRejectReq({ comment: 'Needs more detail' }),
      params
    );
    expect(res.status).toBe(404);
  });

  it('marks the review rejected and the asset rework_requested', async () => {
    authMock.mockResolvedValue({ user: { id: 'r-1', role: 'reviewer' } });
    prismaMock.review.findUnique.mockResolvedValue({
      id: 'review-1',
      assetId: 'asset-1',
      asset: { id: 'asset-1' },
    });
    const { POST } = await import('@/app/api/reviews/[id]/reject/route');
    const res = await POST(
      buildRejectReq({ comment: 'Needs more detail' }),
      params
    );
    expect(res.status).toBe(200);
    expect(prismaMock.$transaction).toHaveBeenCalled();
  });
});
