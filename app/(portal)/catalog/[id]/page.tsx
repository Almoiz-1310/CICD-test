import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { StatusBadge } from '@/components/portal/StatusBadge';
import { getAssetById } from '@/lib/data/catalog';
import { labelForAssetType } from '@/lib/asset-types';
import { pageTitle } from '@/lib/site';

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const asset = await getAssetById(id);
  return {
    title: asset ? pageTitle(asset.name) : pageTitle('Asset'),
  };
}

export default async function CatalogDetailPage({ params }: Props) {
  const { id } = await params;
  const asset = await getAssetById(id);
  if (!asset) notFound();

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <Link
        href="/catalog"
        className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to catalog
      </Link>

      <div>
        <h1 className="text-3xl font-semibold">{asset.name}</h1>
        <div className="mt-3 flex flex-wrap gap-2">
          <StatusBadge status={asset.status} />
          {asset.isRetroactiveRegistration && (
            <span className="rounded-full bg-secondary px-3 py-0.5 text-xs font-medium">
              Retroactive inventory
            </span>
          )}
        </div>
      </div>

      <div className="grid gap-4 rounded-lg border border-border bg-card p-5 sm:grid-cols-2">
        <Meta label="Owner" value={asset.owner.name} />
        <Meta
          label="Contact"
          value={
            <a
              href={`mailto:${asset.ownerContact}`}
              className="text-primary hover:underline"
            >
              {asset.ownerContact}
            </a>
          }
        />
        <Meta label="Department" value={asset.department.name} />
        <Meta label="Type" value={labelForAssetType(asset.type)} />
        <Meta label="Tool" value={asset.toolUsed ?? '—'} />
        {asset.githubRepoUrl && (
          <Meta
            label="Repository"
            value={
              <a
                href={asset.githubRepoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                GitHub
              </a>
            }
          />
        )}
      </div>

      <section>
        <h2 className="mb-2 text-lg font-semibold">Purpose</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {asset.purpose}
        </p>
      </section>

      {asset.status === 'approved' && asset.runRecords.length > 0 && (
        <section>
          <h2 className="mb-2 text-lg font-semibold">
            Performance (last 7 days)
          </h2>
          <p className="text-sm text-muted-foreground">
            Runs:{' '}
            {asset.runRecords
              .reduce((s, r) => s + r.runCount, 0)
              .toLocaleString()}{' '}
            · Minutes saved:{' '}
            {asset.runRecords
              .reduce((s, r) => s + r.estimatedMinutesSaved, 0)
              .toLocaleString()}
          </p>
        </section>
      )}
    </div>
  );
}

function Meta({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-wide text-muted-foreground">
        {label}
      </div>
      <div className="mt-1 text-sm font-medium">{value}</div>
    </div>
  );
}
