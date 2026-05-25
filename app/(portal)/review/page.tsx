import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { ReviewQueueClient } from '@/components/portal/ReviewQueueClient';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { pageTitle } from '@/lib/site';

export const metadata: Metadata = {
  title: pageTitle('Review'),
};

export default async function ReviewQueuePage() {
  const session = await auth();
  if (
    session?.user?.role !== 'reviewer' &&
    session?.user?.role !== 'coe_admin'
  ) {
    redirect('/dashboard');
  }

  const reviews = await prisma.review.findMany({
    where: { status: { in: ['pending', 'in_progress'] } },
    include: {
      asset: {
        include: {
          owner: { select: { name: true, email: true } },
          department: { select: { name: true } },
        },
      },
    },
    orderBy: { requestedAt: 'asc' },
  });

  return (
    <ReviewQueueClient
      reviews={reviews.map((r) => ({
        ...r,
        requestedAt: r.requestedAt.toISOString(),
      }))}
    />
  );
}
