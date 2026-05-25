import { requireRole } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { activateN8nWorkflow } from '@/lib/services/n8n';
import { notifySlack } from '@/lib/services/slack';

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
  const { comment } = await req.json().catch(() => ({ comment: '' }));

  const review = await prisma.review.findUnique({
    where: { id },
    include: { asset: true },
  });
  if (!review) {
    return Response.json({ error: 'Not found' }, { status: 404 });
  }
  if (review.asset.ownerId === session.user.id) {
    return Response.json(
      { error: 'Reviewer cannot approve own asset' },
      { status: 403 }
    );
  }

  await prisma.review.update({
    where: { id },
    data: {
      status: 'approved',
      reviewerId: session.user.id,
      actionedAt: new Date(),
    },
  });

  if (comment) {
    await prisma.reviewComment.create({
      data: {
        reviewId: id,
        authorId: session.user.id,
        content: comment,
        actionType: 'approve',
      },
    });
  }

  const asset = review.asset;
  let activated = false;

  if (asset.type === 'n8n_workflow' && asset.n8nWorkflowJson) {
    const result = await activateN8nWorkflow(asset.n8nWorkflowJson);
    if (result.ok) {
      activated = true;
      await prisma.asset.update({
        where: { id: asset.id },
        data: {
          status: 'approved',
          approvedAt: new Date(),
          activatedAt: new Date(),
          n8nWorkflowId: result.workflowId,
        },
      });
    } else {
      await prisma.asset.update({
        where: { id: asset.id },
        data: { status: 'approved', approvedAt: new Date() },
      });
      await prisma.auditLog.create({
        data: {
          actorId: session.user.id,
          eventType: 'asset.activation_failed',
          entityType: 'asset',
          entityId: asset.id,
          metadata: { error: result.error },
        },
      });
    }
  } else {
    await prisma.asset.update({
      where: { id: asset.id },
      data: {
        status: 'approved',
        approvedAt: new Date(),
        activatedAt: new Date(),
      },
    });
    activated = true;
  }

  await prisma.auditLog.create({
    data: {
      actorId: session.user.id,
      eventType: 'review.approved',
      entityType: 'review',
      entityId: id,
      afterValue: { assetStatus: 'approved', activated },
    },
  });

  void notifySlack(`COE approved: *${asset.name}* → approved`);

  return Response.json({ ok: true, assetStatus: 'approved' as const });
}
