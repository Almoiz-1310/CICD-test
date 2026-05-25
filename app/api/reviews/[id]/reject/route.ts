import { requireRole } from '@/lib/auth';
import { prisma } from '@/lib/db';

type Params = { params: Promise<{ id: string }> };

export async function POST(req: Request, { params }: Params) {
  let session;
  try {
    session = await requireRole(['reviewer', 'coe_admin']);
  } catch (e) {
    const msg = e instanceof Error ? e.message : '';
    return Response.json(
      { error: msg === 'FORBIDDEN' ? 'Forbidden' : 'Unauthorized' },
      { status: msg === 'FORBIDDEN' ? 403 : 401 }
    );
  }

  const { id } = await params;
  const { comment } = await req.json();
  if (!comment?.trim()) {
    return Response.json({ error: 'Comment required' }, { status: 400 });
  }

  const review = await prisma.review.findUnique({
    where: { id },
    include: { asset: true },
  });
  if (!review) {
    return Response.json({ error: 'Not found' }, { status: 404 });
  }

  await prisma.$transaction([
    prisma.review.update({
      where: { id },
      data: {
        status: 'rejected',
        reviewerId: session.user.id,
        actionedAt: new Date(),
      },
    }),
    prisma.asset.update({
      where: { id: review.assetId },
      data: { status: 'rework_requested' },
    }),
    prisma.reviewComment.create({
      data: {
        reviewId: id,
        authorId: session.user.id,
        content: comment,
        actionType: 'reject',
      },
    }),
    prisma.auditLog.create({
      data: {
        actorId: session.user.id,
        eventType: 'review.rejected',
        entityType: 'review',
        entityId: id,
      },
    }),
  ]);

  return Response.json({ ok: true });
}
