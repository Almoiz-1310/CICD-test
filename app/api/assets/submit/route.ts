import { NextRequest } from 'next/server';
import { AssetType } from '@/generated/prisma/client';
import { requireSession } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { createWorkflowPullRequest } from '@/lib/services/github';
import { n8nJsonToMermaid } from '@/lib/services/mermaid';
import { notifySlack } from '@/lib/services/slack';

export async function POST(req: NextRequest) {
  let session;
  try {
    session = await requireSession();
  } catch {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  const {
    name,
    type,
    purpose,
    systemsTouched,
    credentialsRequired,
    manualTimeMinutesPerRun,
    estimatedRunsPerWeek,
    departmentId,
    ownerContact,
    contextDoc,
    testingReportDoc,
    n8nWorkflowJson,
    toolUsed,
  } = body;

  if (!name || !type || !purpose || !departmentId || !ownerContact) {
    return Response.json({ error: 'Missing required fields' }, { status: 400 });
  }
  if (!contextDoc?.trim() || !testingReportDoc?.trim()) {
    return Response.json(
      { error: 'context.md and testing-report.md are required' },
      { status: 400 }
    );
  }

  let mermaidSource: string | undefined;
  if (type === AssetType.n8n_workflow && n8nWorkflowJson) {
    try {
      const parsed =
        typeof n8nWorkflowJson === 'string'
          ? JSON.parse(n8nWorkflowJson)
          : n8nWorkflowJson;
      mermaidSource = n8nJsonToMermaid(parsed);
    } catch {
      mermaidSource = undefined;
    }
  }

  const asset = await prisma.$transaction(async (tx) => {
    const created = await tx.asset.create({
      data: {
        name,
        type: type as AssetType,
        status: 'submitted',
        purpose,
        systemsTouched: systemsTouched ?? [],
        credentialsRequired,
        manualTimeMinutesPerRun,
        estimatedRunsPerWeek,
        departmentId,
        ownerId: session.user.id,
        ownerContact,
        contextDoc,
        testingReportDoc,
        n8nWorkflowJson: n8nWorkflowJson ?? undefined,
        mermaidSource,
        toolUsed,
        submittedAt: new Date(),
      },
    });

    const review = await tx.review.create({
      data: { assetId: created.id, status: 'pending' },
    });

    await tx.auditLog.create({
      data: {
        actorId: session.user.id,
        eventType: 'asset.submitted',
        entityType: 'asset',
        entityId: created.id,
        afterValue: { status: 'submitted', reviewId: review.id },
      },
    });

    return created;
  });

  let githubPrUrl: string | null = null;
  if (type === AssetType.n8n_workflow && n8nWorkflowJson) {
    const jsonStr =
      typeof n8nWorkflowJson === 'string'
        ? n8nWorkflowJson
        : JSON.stringify(n8nWorkflowJson, null, 2);
    githubPrUrl = await createWorkflowPullRequest({
      assetName: name,
      workflowJson: jsonStr,
      contextMd: contextDoc,
      testingReportMd: testingReportDoc,
      mermaidSource,
    });
    if (githubPrUrl) {
      await prisma.asset.update({
        where: { id: asset.id },
        data: { githubPrUrl },
      });
      await prisma.review.updateMany({
        where: { assetId: asset.id },
        data: { githubPrUrl },
      });
    }
  }

  void notifySlack(
    `COE submission ready for review: *${name}* (${session.user.email})`
  );

  return Response.json({
    submissionId: asset.id,
    githubPrUrl,
  });
}
