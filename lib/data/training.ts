import { prisma } from '@/lib/db';

export async function getTrainingForUser(userId: string) {
  const [modules, completions] = await Promise.all([
    prisma.trainingModule.findMany({
      where: { isActive: true },
      orderBy: [{ track: 'asc' }, { sortOrder: 'asc' }],
    }),
    prisma.userTrainingCompletion.findMany({
      where: { userId },
      select: { moduleId: true },
    }),
  ]);
  const completedIds = new Set(completions.map((c) => c.moduleId));
  return modules.map((m) => ({
    ...m,
    completed: completedIds.has(m.id),
  }));
}
