import { prisma } from '@/lib/db';
import { notifySlack } from '@/lib/services/slack';

const SLA_HOURS = 48;

export async function POST(req: Request) {
  const secret = req.headers.get('X-Cron-Secret');
  if (!secret || secret !== process.env.CRON_SECRET) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const cutoff = new Date(Date.now() - SLA_HOURS * 60 * 60 * 1000);
  const stale = await prisma.review.findMany({
    where: {
      status: { in: ['pending', 'in_progress'] },
      requestedAt: { lt: cutoff },
      escalatedAt: null,
    },
    include: { asset: { select: { name: true } } },
  });

  for (const r of stale) {
    await prisma.review.update({
      where: { id: r.id },
      data: { escalatedAt: new Date() },
    });
    await prisma.auditLog.create({
      data: {
        eventType: 'review.escalated',
        entityType: 'review',
        entityId: r.id,
        metadata: { assetName: r.asset.name, slaHours: SLA_HOURS },
      },
    });
    void notifySlack(
      `COE review SLA exceeded (>${SLA_HOURS}h): *${r.asset.name}*`
    );
  }

  return Response.json({ escalated: stale.length });
}
