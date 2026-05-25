/**
 * Integration tests for the auth boundary used by API routes:
 *   GET /api/health           — public, no auth required
 *   GET /api/assets           — requires session
 *   GET /api/reviews          — requires reviewer / coe_admin
 *   POST /api/admin/retroactive — requires coe_admin
 *   POST /api/cron/*          — requires X-Cron-Secret header
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';

const prismaMock = {
  $queryRaw: vi.fn(),
  asset: { findMany: vi.fn(), count: vi.fn() },
  review: { findMany: vi.fn() },
};

const authMock = vi.fn();

vi.mock('@/lib/db', () => ({ prisma: prismaMock }));
vi.mock('@/lib/auth', () => ({
  auth: authMock,
  requireSession: async () => {
    const session = await authMock();
    if (!session?.user?.id) throw new Error('UNAUTHORIZED');
    return session;
  },
  requireRole: async (allowed: string[]) => {
    const session = await authMock();
    if (!session?.user?.id) throw new Error('UNAUTHORIZED');
    if (!allowed.includes(session.user.role)) throw new Error('FORBIDDEN');
    return session;
  },
  hasRole: (role: string, allowed: string[]) => allowed.includes(role),
  handlers: {},
  signIn: vi.fn(),
  signOut: vi.fn(),
}));

vi.mock('@/lib/services/kpi', () => ({
  aggregateKpis: vi.fn(async () => ({ id: 'snap-1' })),
}));
vi.mock('@/lib/services/slack', () => ({ notifySlack: vi.fn() }));
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }));

beforeEach(() => {
  authMock.mockReset();
  for (const m of [
    prismaMock.$queryRaw,
    prismaMock.asset.findMany,
    prismaMock.asset.count,
    prismaMock.review.findMany,
  ]) {
    m.mockReset();
  }
});

describe('GET /api/health (public)', () => {
  it('returns 200 with status "ok" when DB responds', async () => {
    prismaMock.$queryRaw.mockResolvedValue([{ '?column?': 1 }]);
    const { GET } = await import('@/app/api/health/route');
    const res = await GET();
    expect(res.status).toBe(200);
    await expect(res.json()).resolves.toEqual({ status: 'ok', db: 'ok' });
  });

  it('returns 503 with degraded status on DB failure', async () => {
    prismaMock.$queryRaw.mockRejectedValue(new Error('connection refused'));
    const { GET } = await import('@/app/api/health/route');
    const res = await GET();
    expect(res.status).toBe(503);
  });
});

describe('GET /api/assets (session required)', () => {
  function makeReq(query = '') {
    return {
      nextUrl: new URL(`http://localhost/api/assets${query}`),
    } as unknown as import('next/server').NextRequest;
  }

  it('returns 401 when no session', async () => {
    authMock.mockResolvedValue(null);
    const { GET } = await import('@/app/api/assets/route');
    const res = await GET(makeReq());
    expect(res.status).toBe(401);
  });

  it('returns the catalog page when authenticated', async () => {
    authMock.mockResolvedValue({
      user: { id: 'u-1', role: 'employee', email: 'e@f.test' },
    });
    prismaMock.asset.findMany.mockResolvedValue([{ id: 'a-1', name: 'X' }]);
    prismaMock.asset.count.mockResolvedValue(1);

    const { GET } = await import('@/app/api/assets/route');
    const res = await GET(makeReq('?page=1&pageSize=12'));
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.total).toBe(1);
    expect(body.items).toHaveLength(1);
    expect(body.page).toBe(1);
    expect(body.pageSize).toBe(12);
  });

  it('caps pageSize at 50 and floors page at 1', async () => {
    authMock.mockResolvedValue({ user: { id: 'u-1', role: 'employee' } });
    prismaMock.asset.findMany.mockResolvedValue([]);
    prismaMock.asset.count.mockResolvedValue(0);
    const { GET } = await import('@/app/api/assets/route');
    const res = await GET(makeReq('?page=-5&pageSize=999'));
    const body = await res.json();
    expect(body.page).toBe(1);
    expect(body.pageSize).toBe(50);
  });
});

describe('GET /api/reviews (role required)', () => {
  it('returns 401 when no session', async () => {
    authMock.mockResolvedValue(null);
    const { GET } = await import('@/app/api/reviews/route');
    const res = await GET();
    expect(res.status).toBe(401);
  });

  it('returns 403 when role is employee', async () => {
    authMock.mockResolvedValue({ user: { id: 'u-1', role: 'employee' } });
    const { GET } = await import('@/app/api/reviews/route');
    const res = await GET();
    expect(res.status).toBe(403);
  });

  it('returns 200 with the review queue for reviewers', async () => {
    authMock.mockResolvedValue({ user: { id: 'r-1', role: 'reviewer' } });
    prismaMock.review.findMany.mockResolvedValue([
      { id: 'r-1', status: 'pending' },
    ]);
    const { GET } = await import('@/app/api/reviews/route');
    const res = await GET();
    expect(res.status).toBe(200);
    await expect(res.json()).resolves.toHaveLength(1);
  });
});

describe('POST /api/cron/* (header secret)', () => {
  it('rejects requests missing X-Cron-Secret', async () => {
    process.env.CRON_SECRET = 'expected';
    const { POST } = await import('@/app/api/cron/kpi-aggregation/route');
    const req = new Request('http://localhost/api/cron/kpi-aggregation', {
      method: 'POST',
    });
    const res = await POST(req);
    expect(res.status).toBe(401);
  });

  it('accepts requests with the correct secret', async () => {
    process.env.CRON_SECRET = 'expected';
    const { POST } = await import('@/app/api/cron/kpi-aggregation/route');
    const req = new Request('http://localhost/api/cron/kpi-aggregation', {
      method: 'POST',
      headers: { 'X-Cron-Secret': 'expected' },
    });
    const res = await POST(req);
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.ok).toBe(true);
    expect(body.snapshotId).toBe('snap-1');
  });
});
