import type { AssetType } from '@/generated/prisma/client';
import { prisma } from '@/lib/db';
import { resolveCatalogStatusFilter } from '@/lib/asset-status';

export async function listCatalogAssets(params: {
  q?: string;
  type?: AssetType;
  departmentId?: string;
  status?: string;
  page?: number;
  pageSize?: number;
}) {
  const page = params.page ?? 1;
  const pageSize = params.pageSize ?? 12;
  const statusFilter = resolveCatalogStatusFilter(params.status);

  const where = {
    status: { in: statusFilter },
    ...(params.type ? { type: params.type } : {}),
    ...(params.q
      ? {
          OR: [
            { name: { contains: params.q, mode: 'insensitive' as const } },
            { purpose: { contains: params.q, mode: 'insensitive' as const } },
          ],
        }
      : {}),
    ...(params.departmentId ? { departmentId: params.departmentId } : {}),
  };

  const [items, total, departments] = await Promise.all([
    prisma.asset.findMany({
      where,
      include: {
        owner: { select: { name: true, email: true } },
        department: { select: { name: true } },
      },
      orderBy: { updatedAt: 'desc' },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.asset.count({ where }),
    prisma.department.findMany({ orderBy: { name: 'asc' } }),
  ]);

  return { items, total, page, pageSize, departments };
}

export async function getAssetById(id: string) {
  return prisma.asset.findUnique({
    where: { id },
    include: {
      owner: { select: { name: true, email: true } },
      department: { select: { name: true } },
      reviews: {
        orderBy: { requestedAt: 'desc' },
        include: {
          reviewer: { select: { name: true } },
          comments: { orderBy: { createdAt: 'asc' } },
        },
      },
      runRecords: { orderBy: { date: 'desc' }, take: 8 },
    },
  });
}
