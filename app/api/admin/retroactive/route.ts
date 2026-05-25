import { NextRequest } from 'next/server';
import { AssetType } from '@/generated/prisma/client';
import { requireRole } from '@/lib/auth';
import { prisma } from '@/lib/db';

export async function POST(req: NextRequest) {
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

  const body = await req.json();
  const {
    name,
    type,
    purpose,
    departmentId,
    ownerId,
    ownerContact,
    governanceJustification,
    retroactiveAttestationRef,
    toolUsed,
    githubRepoUrl,
  } = body;

  if (!governanceJustification?.trim()) {
    return Response.json(
      { error: 'governanceJustification is required' },
      { status: 400 }
    );
  }

  const asset = await prisma.$transaction(async (tx) => {
    const created = await tx.asset.create({
      data: {
        name,
        type: type as AssetType,
        status: 'approved',
        purpose,
        departmentId,
        ownerId,
        ownerContact,
        toolUsed,
        githubRepoUrl,
        contextDoc: '# Retroactive registration\nPre-existing Fulcrum asset.',
        testingReportDoc:
          '# Retroactive\nInventory import — not a new submission path.',
        isRetroactiveRegistration: true,
        retroactiveConfirmedById: session.user.id,
        retroactiveConfirmedAt: new Date(),
        retroactiveGovernanceJustification: governanceJustification,
        retroactiveAttestationRef,
        activatedAt: new Date(),
        approvedAt: new Date(),
      },
    });

    await tx.auditLog.create({
      data: {
        actorId: session.user.id,
        eventType: 'asset.retroactive_registration',
        entityType: 'asset',
        entityId: created.id,
        afterValue: body,
      },
    });

    return created;
  });

  return Response.json({ assetId: asset.id });
}
