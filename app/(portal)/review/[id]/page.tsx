import { redirect, notFound } from 'next/navigation';
import { ReviewDetailClient } from '@/components/portal/ReviewQueueClient';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';

type Props = { params: Promise<{ id: string }> };

export default async function ReviewDetailPage({ params }: Props) {
  const session = await auth();
  if (
    session?.user?.role !== 'reviewer' &&
    session?.user?.role !== 'coe_admin'
  ) {
    redirect('/dashboard');
  }

  const { id } = await params;
  const review = await prisma.review.findUnique({
    where: { id },
    include: {
      asset: {
        include: { owner: { select: { name: true } } },
      },
    },
  });
  if (!review) notFound();

  return <ReviewDetailClient review={review} />;
}
