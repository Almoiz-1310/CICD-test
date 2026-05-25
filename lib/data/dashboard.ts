import type { AssetStatus } from '@/generated/prisma/client';
import { prisma } from '@/lib/db';
import {
  CATALOG_DEFAULT_STATUSES,
  MY_SUBMISSION_BUCKETS,
  MY_SUBMISSION_CARD_KEYS,
  MY_SUBMISSION_STATUSES,
  type MySubmissionCardKey,
} from '@/lib/asset-status';

const ORG_RECENT_STATUSES = CATALOG_DEFAULT_STATUSES.filter(
  (s) => s !== 'draft'
);
import { getDashboardMetrics } from '@/lib/services/kpi';

export async function getRecentActivity(limit = 8) {
  return prisma.auditLog.findMany({
    where: {
      eventType: {
        in: [
          'asset.submitted',
          'review.approved',
          'review.rejected',
          'asset.retroactive_registration',
        ],
      },
    },
    orderBy: { createdAt: 'desc' },
    take: limit,
    include: { actor: { select: { name: true } } },
  });
}

export async function getDashboardPageData() {
  const [metrics, recent, departments] = await Promise.all([
    getDashboardMetrics(),
    getRecentActivity(),
    prisma.department.findMany({ orderBy: { name: 'asc' } }),
  ]);
  return { metrics, recent, departments };
}

export async function getEmployeeDashboardData(userId: string) {
  const [submissionCounts, myAssets, recentAssets] = await Promise.all([
    Promise.all(
      MY_SUBMISSION_CARD_KEYS.map((key) =>
        prisma.asset.count({
          where: {
            ownerId: userId,
            status: { in: MY_SUBMISSION_BUCKETS[key] },
          },
        })
      )
    ),
    prisma.asset.findMany({
      where: {
        ownerId: userId,
        status: { in: MY_SUBMISSION_STATUSES },
      },
      include: {
        owner: { select: { name: true } },
        department: { select: { name: true } },
      },
      orderBy: { updatedAt: 'desc' },
    }),
    prisma.asset.findMany({
      where: { status: { in: ORG_RECENT_STATUSES } },
      include: {
        owner: { select: { name: true } },
        department: { select: { name: true } },
      },
      orderBy: { updatedAt: 'desc' },
      take: 10,
    }),
  ]);

  const mapAsset = (a: (typeof myAssets)[number]) => ({
    id: a.id,
    name: a.name,
    type: a.type,
    status: a.status as AssetStatus,
    ownerName: a.owner.name,
    departmentName: a.department.name,
    updatedAt: a.updatedAt,
  });

  const submissions = Object.fromEntries(
    MY_SUBMISSION_CARD_KEYS.map((key, i) => [key, submissionCounts[i]])
  ) as Record<MySubmissionCardKey, number>;

  return {
    submissions,
    myAssets: myAssets.map(mapAsset),
    recentAssets: recentAssets.map(mapAsset),
  };
}
