import type { Metadata } from 'next';
import { BuildPageClient } from '@/components/portal/BuildPageClient';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { pageTitle } from '@/lib/site';

export const metadata: Metadata = {
  title: pageTitle('Build'),
  description: 'Submit AI assets for COE review.',
};

export default async function BuildPage() {
  const session = await auth();
  const departments = await prisma.department.findMany({ orderBy: { name: 'asc' } });
  const user = session?.user?.id
    ? await prisma.user.findUnique({
        where: { id: session.user.id },
        select: { departmentId: true },
      })
    : null;

  return (
    <BuildPageClient
      departments={departments}
      departmentId={user?.departmentId ?? undefined}
    />
  );
}
