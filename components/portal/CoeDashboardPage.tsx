import Link from 'next/link';
import { StartHere } from '@/components/portal/StartHere';
import { formatDate } from '@/lib/format';

type Metrics = {
  approvedAssetCount: number;
  submittedAssetCount: number;
  underReviewCount: number;
  hoursSavedPerWeek: number;
  departmentsEnabled: number;
  averageMaturityScore: number | null;
  lastUpdated: Date | null;
};

type Activity = {
  id: string;
  eventType: string;
  createdAt: Date;
  actor: { name: string } | null;
};

export function CoeDashboardPage({
  metrics,
  recent,
}: {
  metrics: Metrics;
  recent: Activity[];
}) {
  const lastUpdatedLabel = metrics.lastUpdated
    ? `Last updated: ${formatDate(metrics.lastUpdated.toISOString())}`
    : 'Last updated: pending first aggregation';

  return (
    <div className="space-y-10">
      <StartHere />

      <section>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-lg font-semibold text-foreground">
            COE Overview
          </h2>
          <p className="text-xs text-muted-foreground">{lastUpdatedLabel}</p>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <KpiTile
            label="Approved assets"
            value={metrics.approvedAssetCount.toString()}
          />
          <KpiTile
            label="Hours saved / week"
            value={Math.round(metrics.hoursSavedPerWeek).toString()}
          />
          <KpiTile
            label="Teams enabled"
            value={metrics.departmentsEnabled.toString()}
          />
          <KpiTile
            label="Avg maturity"
            value={
              metrics.averageMaturityScore != null
                ? metrics.averageMaturityScore.toFixed(1)
                : '—'
            }
          />
        </div>
        <p className="mt-3 text-sm text-muted-foreground">
          {metrics.submittedAssetCount} submitted ·{' '}
          {metrics.underReviewCount} under review ·{' '}
          <Link href="/measurement" className="link-brand">
            Full measurement →
          </Link>
        </p>
      </section>

      <section>
        <h2 className="mb-4 text-lg font-semibold text-foreground">
          Recent activity
        </h2>
        <ul className="divide-y divide-border rounded-lg border border-border bg-card">
          {recent.length === 0 ? (
            <li className="px-4 py-6 text-center text-sm text-muted-foreground">
              No activity yet.
            </li>
          ) : (
            recent.map((a) => (
              <li
                key={a.id}
                className="flex items-center justify-between px-4 py-3 text-sm"
              >
                <span className="text-foreground">
                  {a.actor?.name ?? 'System'} —{' '}
                  {a.eventType.replace(/\./g, ' ')}
                </span>
                <span className="text-muted-foreground">
                  {formatDate(a.createdAt.toISOString())}
                </span>
              </li>
            ))
          )}
        </ul>
      </section>
    </div>
  );
}

function KpiTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <div className="text-sm text-muted-foreground">{label}</div>
      <div className="mt-2 text-3xl font-semibold text-foreground">{value}</div>
    </div>
  );
}
