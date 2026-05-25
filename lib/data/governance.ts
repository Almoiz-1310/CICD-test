import { prisma } from '@/lib/db';

export async function getGovernanceSections() {
  return prisma.governanceContent.findMany({
    orderBy: { sectionKey: 'asc' },
    include: { updatedBy: { select: { name: true } } },
  });
}
