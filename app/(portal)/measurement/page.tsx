import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { MeasurementPageClient } from '@/components/portal/MeasurementPageClient';
import { auth } from '@/lib/auth';
import { labelForAssetType } from '@/lib/asset-types';
import { getDashboardMetrics } from '@/lib/services/kpi';
import { prisma } from '@/lib/db';
import { pageTitle } from '@/lib/site';
import type { AssetType } from '@/generated/prisma/client';

export const metadata: Metadata = {
  title: pageTitle('Measurement'),
};

export default async function MeasurementPage() {
  const session = await auth();
  if (
    session?.user?.role !== 'reviewer' &&
    session?.user?.role !== 'coe_admin'
  ) {
    redirect('/dashboard');
  }

  const metrics = await getDashboardMetrics();

  const byDept = await prisma.asset.groupBy({
    by: ['departmentId'],
    where: { status: 'approved' },
    _count: true,
  });
  const depts = await prisma.department.findMany();
  const deptMap = Object.fromEntries(depts.map((d) => [d.id, d.name]));

  const byType = await prisma.asset.groupBy({
    by: ['type'],
    where: { status: 'approved' },
    _count: true,
  });

  const snapshots = await prisma.kpiSnapshot.findMany({
    orderBy: { aggregatedAt: 'desc' },
    take: 8,
  });

  return (
    <MeasurementPageClient
      metrics={metrics}
      byDept={byDept.map((b) => ({
        name: deptMap[b.departmentId] ?? 'Unknown',
        count: b._count,
      }))}
      byType={byType.map((b) => ({
        type: labelForAssetType(b.type as AssetType),
        count: b._count,
      }))}
      trend={snapshots.map((s) => ({
        date: s.aggregatedAt.toISOString(),
        hoursSaved: s.hoursSavedPerWeek,
        approved: s.approvedAssetCount,
      }))}
    />
  );
}
