import { UserRole } from '@/generated/prisma/client';
import { requireRole } from '@/lib/auth';
import { prisma } from '@/lib/db';

type Params = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, { params }: Params) {
  let session;
  try {
    session = await requireRole(['coe_admin']);
  } catch (e) {
    const msg = e instanceof Error ? e.message : '';
    return Response.json(
      { error: msg === 'FORBIDDEN' ? 'Forbidden' : 'Unauthorized' },
      { status: msg === 'FORBIDDEN' ? 403 : 401 }
    );
  }

  const { id } = await params;
  const { role } = await req.json();
  if (!Object.values(UserRole).includes(role)) {
    return Response.json({ error: 'Invalid role' }, { status: 400 });
  }

  const before = await prisma.user.findUnique({ where: { id } });
  const user = await prisma.user.update({
    where: { id },
    data: { role },
  });

  await prisma.auditLog.create({
    data: {
      actorId: session.user.id,
      eventType: 'user.role_changed',
      entityType: 'user',
      entityId: id,
      beforeValue: { role: before?.role },
      afterValue: { role },
    },
  });

  return Response.json(user);
}
