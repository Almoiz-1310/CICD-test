/**
 * Integration tests for the KPI aggregation pipeline (lib/services/kpi.ts).
 * Verifies the maths that backs the Measurement dashboard and dashboard cards.
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';

const prismaMock = {
  asset: {
    findMany: vi.fn(),
    count: vi.fn(),
  },
  kpiSnapshot: {
    create: vi.fn(),
    findFirst: vi.fn(),
  },
};

vi.mock('@/lib/db', () => ({ prisma: prismaMock }));

beforeEach(() => {
  prismaMock.asset.findMany.mockReset();
  prismaMock.asset.count.mockReset();
  prismaMock.kpiSnapshot.create.mockReset();
  prismaMock.kpiSnapshot.findFirst.mockReset();
});

describe('aggregateKpis', () => {
  it('produces zero baseline + zero hours when there are no approved assets', async () => {
    prismaMock.asset.findMany.mockResolvedValue([]);
    prismaMock.kpiSnapshot.create.mockImplementation(async ({ data }) => ({
      id: 'snap-1',
      ...data,
    }));

    const { aggregateKpis } = await import('@/lib/services/kpi');
    const snap = await aggregateKpis();

    expect(prismaMock.kpiSnapshot.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          approvedAssetCount: 0,
          hoursSavedPerWeek: 0,
          departmentsEnabled: 0,
          averageMaturityScore: null,
        }),
      })
    );
    expect(snap.id).toBe('snap-1');
  });

  it('sums baseline hours from manualTime × runsPerWeek across assets', async () => {
    prismaMock.asset.findMany.mockResolvedValue([
      {
        id: 'a-1',
        manualTimeMinutesPerRun: 60,
        estimatedRunsPerWeek: 5,
        departmentId: 'd-1',
        maturityScore: 4,
        runRecords: [],
      },
      {
        id: 'a-2',
        manualTimeMinutesPerRun: 30,
        estimatedRunsPerWeek: 2,
        departmentId: 'd-2',
        maturityScore: 2,
        runRecords: [],
      },
    ]);
    prismaMock.kpiSnapshot.create.mockImplementation(async ({ data }) => data);

    const { aggregateKpis } = await import('@/lib/services/kpi');
    const out = await aggregateKpis();

    // (60*5 + 30*2) / 60 = 6
    expect(out.hoursSavedPerWeek).toBe(6);
    expect(out.approvedAssetCount).toBe(2);
    expect(out.departmentsEnabled).toBe(2);
    expect(out.averageMaturityScore).toBe(3);
  });

  it('counts unique departments only once', async () => {
    prismaMock.asset.findMany.mockResolvedValue([
      { id: 'a-1', departmentId: 'd-1', runRecords: [] },
      { id: 'a-2', departmentId: 'd-1', runRecords: [] },
      { id: 'a-3', departmentId: 'd-2', runRecords: [] },
    ]);
    prismaMock.kpiSnapshot.create.mockImplementation(async ({ data }) => data);
    const { aggregateKpis } = await import('@/lib/services/kpi');
    const out = await aggregateKpis();
    expect(out.departmentsEnabled).toBe(2);
  });

  it('returns null averageMaturityScore when none are set', async () => {
    prismaMock.asset.findMany.mockResolvedValue([
      { id: 'a-1', departmentId: 'd-1', runRecords: [], maturityScore: null },
    ]);
    prismaMock.kpiSnapshot.create.mockImplementation(async ({ data }) => data);
    const { aggregateKpis } = await import('@/lib/services/kpi');
    const out = await aggregateKpis();
    expect(out.averageMaturityScore).toBeNull();
  });
});

describe('getDashboardMetrics', () => {
  it('falls back to live counts when no snapshot exists yet', async () => {
    prismaMock.kpiSnapshot.findFirst.mockResolvedValue(null);
    prismaMock.asset.count
      .mockResolvedValueOnce(7)
      .mockResolvedValueOnce(3)
      .mockResolvedValueOnce(2);

    const { getDashboardMetrics } = await import('@/lib/services/kpi');
    const m = await getDashboardMetrics();

    expect(m).toEqual({
      approvedAssetCount: 7,
      submittedAssetCount: 3,
      underReviewCount: 2,
      hoursSavedPerWeek: 0,
      departmentsEnabled: 0,
      averageMaturityScore: null,
      lastUpdated: null,
    });
  });

  it('uses snapshot counts when available', async () => {
    prismaMock.kpiSnapshot.findFirst.mockResolvedValue({
      approvedAssetCount: 12,
      hoursSavedPerWeek: 45.5,
      departmentsEnabled: 4,
      averageMaturityScore: 3.2,
      aggregatedAt: new Date('2025-05-22'),
    });
    prismaMock.asset.count.mockResolvedValueOnce(5).mockResolvedValueOnce(1);

    const { getDashboardMetrics } = await import('@/lib/services/kpi');
    const m = await getDashboardMetrics();

    expect(m.approvedAssetCount).toBe(12);
    expect(m.hoursSavedPerWeek).toBe(45.5);
    expect(m.departmentsEnabled).toBe(4);
    expect(m.averageMaturityScore).toBe(3.2);
    expect(m.lastUpdated).toBeInstanceOf(Date);
  });
});
