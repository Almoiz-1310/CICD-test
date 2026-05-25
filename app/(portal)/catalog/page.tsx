import type { Metadata } from 'next';
import type { AssetType } from '@/generated/prisma/client';
import { CatalogPageClient } from '@/components/portal/CatalogPageClient';
import { auth } from '@/lib/auth';
import { listCatalogAssets } from '@/lib/data/catalog';
import { pageTitle } from '@/lib/site';

export const metadata: Metadata = {
  title: pageTitle('Catalog'),
  description: 'Search and discover COE AI assets.',
};

type Props = {
  searchParams: Promise<{
    q?: string;
    type?: string;
    departmentId?: string;
    status?: string;
    page?: string;
  }>;
};

export default async function CatalogPage({ searchParams }: Props) {
  const session = await auth();
  const params = await searchParams;
  const page = Math.max(1, parseInt(params.page ?? '1', 10));
  const { items, total, pageSize, departments } = await listCatalogAssets({
    q: params.q,
    type: params.type as AssetType | undefined,
    departmentId: params.departmentId,
    status: params.status,
    page,
  });

  const canReview =
    session?.user?.role === 'reviewer' || session?.user?.role === 'coe_admin';

  return (
    <CatalogPageClient
      items={items}
      total={total}
      page={page}
      pageSize={pageSize}
      departments={departments}
      canReview={canReview}
    />
  );
}
