import { prisma } from '@/lib/db';

export async function aggregateKpis() {
  const approved = await prisma.asset.findMany({
    where: { status: 'approved' },
    include: { runRecords: { orderBy: { date: 'desc' }, take: 7 } },
  });

  let hoursSavedPerWeek = 0;
  for (const a of approved) {
    const baseline =
      ((a.manualTimeMinutesPerRun ?? 0) * (a.estimatedRunsPerWeek ?? 0)) / 60;
    hoursSavedPerWeek += baseline;
    const recentRuns = a.runRecords.reduce((s, r) => s + r.successCount, 0);
    if (recentRuns > 0 && a.manualTimeMinutesPerRun) {
      hoursSavedPerWeek += (a.manualTimeMinutesPerRun * recentRuns) / 60 / 7;
    }
  }

  const deptIds = new Set(approved.map((a) => a.departmentId));
  const maturityScores = approved
    .map((a) => a.maturityScore)
    .filter((s): s is number => s != null);
  const averageMaturityScore =
    maturityScores.length > 0
      ? maturityScores.reduce((a, b) => a + b, 0) / maturityScores.length
      : null;

  const snapshot = await prisma.kpiSnapshot.create({
    data: {
      approvedAssetCount: approved.length,
      hoursSavedPerWeek,
      departmentsEnabled: deptIds.size,
      averageMaturityScore,
      aggregatedAt: new Date(),
    },
  });

  return snapshot;
}

export async function getLatestKpiSnapshot() {
  return prisma.kpiSnapshot.findFirst({
    orderBy: { aggregatedAt: 'desc' },
  });
}

export async function getDashboardMetrics() {
  const snapshot = await getLatestKpiSnapshot();
  const approvedCount =
    snapshot?.approvedAssetCount ??
    (await prisma.asset.count({ where: { status: 'approved' } }));
  const submittedCount = await prisma.asset.count({
    where: { status: 'submitted' },
  });
  const underReviewCount = await prisma.asset.count({
    where: { status: 'under_review' },
  });

  return {
    approvedAssetCount: approvedCount,
    submittedAssetCount: submittedCount,
    underReviewCount,
    hoursSavedPerWeek: snapshot?.hoursSavedPerWeek ?? 0,
    departmentsEnabled: snapshot?.departmentsEnabled ?? 0,
    averageMaturityScore: snapshot?.averageMaturityScore ?? null,
    lastUpdated: snapshot?.aggregatedAt ?? null,
  };
}
