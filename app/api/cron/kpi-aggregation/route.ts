import { aggregateKpis } from '@/lib/services/kpi';
import { revalidatePath } from 'next/cache';

export async function POST(req: Request) {
  const secret = req.headers.get('X-Cron-Secret');
  if (!secret || secret !== process.env.CRON_SECRET) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const snapshot = await aggregateKpis();
  revalidatePath('/dashboard');
  revalidatePath('/measurement');

  return Response.json({ ok: true, snapshotId: snapshot.id });
}
