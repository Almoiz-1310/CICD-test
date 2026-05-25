import { NextRequest } from 'next/server';
import type { AssetType } from '@/generated/prisma/client';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { resolveCatalogStatusFilter } from '@/lib/asset-status';

export async function GET(req: NextRequest) {
  const session = await auth();
  if (!session?.user?.id) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = req.nextUrl;
  const q = searchParams.get('q') ?? '';
  const type = searchParams.get('type') as AssetType | null;
  const departmentId = searchParams.get('departmentId');
  const status = searchParams.get('status') ?? undefined;
  const page = Math.max(1, parseInt(searchParams.get('page') ?? '1', 10));
  const pageSize = Math.min(
    50,
    parseInt(searchParams.get('pageSize') ?? '12', 10)
  );

  const role = session.user.role;
  const statusFilter = resolveCatalogStatusFilter(status);

  const where = {
    status: { in: statusFilter },
    ...(type ? { type } : {}),
    ...(q
      ? {
          OR: [
            { name: { contains: q, mode: 'insensitive' as const } },
            { purpose: { contains: q, mode: 'insensitive' as const } },
          ],
        }
      : {}),
    ...(departmentId ? { departmentId } : {}),
  };

  const [items, total] = await Promise.all([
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
  ]);

  return Response.json({ items, total, page, pageSize });
}
