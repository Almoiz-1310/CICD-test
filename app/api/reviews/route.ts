import { requireRole } from '@/lib/auth';
import { prisma } from '@/lib/db';

export async function GET() {
  try {
    await requireRole(['reviewer', 'coe_admin']);
  } catch (e) {
    const msg = e instanceof Error ? e.message : '';
    return Response.json(
      { error: msg === 'FORBIDDEN' ? 'Forbidden' : 'Unauthorized' },
      { status: msg === 'FORBIDDEN' ? 403 : 401 }
    );
  }

  const reviews = await prisma.review.findMany({
    where: { status: { in: ['pending', 'in_progress'] } },
    include: {
      asset: {
        include: {
          owner: { select: { name: true, email: true } },
          department: { select: { name: true } },
        },
      },
      reviewer: { select: { name: true } },
    },
    orderBy: { requestedAt: 'asc' },
  });

  return Response.json(reviews);
}
