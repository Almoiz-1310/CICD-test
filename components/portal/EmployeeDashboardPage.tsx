'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import type { AssetStatus, AssetType } from '@/generated/prisma/client';
import { StatusBadge } from '@/components/portal/StatusBadge';
import {
  MY_SUBMISSION_BUCKETS,
  MY_SUBMISSION_CARD_KEYS,
  mySubmissionCardLabel,
  type MySubmissionCardKey,
} from '@/lib/asset-status';
import { labelForAssetType } from '@/lib/asset-types';
import { formatDate } from '@/lib/format';

type AssetRow = {
  id: string;
  name: string;
  type: AssetType;
  status: AssetStatus;
  ownerName: string;
  departmentName: string;
  updatedAt: Date;
};

const TABLE_SUBTITLE: Record<MySubmissionCardKey, string> = {
  draft: 'Assets you are still drafting',
  submitted: 'Assets you have submitted',
  under_review: 'Your assets under COE review',
  approved: 'Your approved assets',
  rework_requested: 'Assets sent back for rework',
};

function formatOwnerShort(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length < 2) return name;
  return `${parts[0]} ${parts[parts.length - 1][0]}.`;
}

export function EmployeeDashboardPage({
  submissions,
  myAssets,
  recentAssets,
}: {
  submissions: Record<MySubmissionCardKey, number>;
  myAssets: AssetRow[];
  recentAssets: AssetRow[];
}) {
  const [activeFilter, setActiveFilter] = useState<MySubmissionCardKey | null>(
    null
  );
  const tableAssets = useMemo(() => {
    if (activeFilter === null) return recentAssets;
    return myAssets.filter((a) =>
      MY_SUBMISSION_BUCKETS[activeFilter].includes(a.status)
    );
  }, [activeFilter, myAssets, recentAssets]);

  const tableTitle =
    activeFilter === null
      ? 'Recent Assets'
      : mySubmissionCardLabel(activeFilter);
  const tableSubtitle =
    activeFilter === null
      ? 'Last 10 assets across the Fulcrum COE'
      : TABLE_SUBTITLE[activeFilter];

  const emptyMessage =
    activeFilter === null
      ? 'No assets yet.'
      : `No ${mySubmissionCardLabel(activeFilter).toLowerCase()} assets.`;

  function showOrgWide() {
    setActiveFilter(null);
  }

  function handleCardClick(key: MySubmissionCardKey) {
    setActiveFilter((current) => (current === key ? null : key));
  }

  return (
    <div className="space-y-10" onClick={showOrgWide}>
      <section>
        <h2 className="mb-4 text-lg font-semibold text-foreground">
          My Submissions
        </h2>
        <div
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5"
          onClick={(e) => e.stopPropagation()}
          onKeyDown={(e) => e.stopPropagation()}
        >
          {MY_SUBMISSION_CARD_KEYS.map((key) => (
            <SubmissionCard
              key={key}
              label={mySubmissionCardLabel(key)}
              value={submissions[key]}
              active={activeFilter === key}
              onClick={() => handleCardClick(key)}
            />
          ))}
        </div>
      </section>

      <section onClick={(e) => e.stopPropagation()}>
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-foreground">
            {tableTitle}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">{tableSubtitle}</p>
        </div>

        <div className="card-fulcrum overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-secondary/60 text-left text-xs font-medium uppercase tracking-wide text-muted-foreground">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Type</th>
                <th className="px-4 py-3">Owner</th>
                <th className="px-4 py-3">Department</th>
                <th className="px-4 py-3">Last updated</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {tableAssets.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-8 text-center text-muted-foreground"
                  >
                    {emptyMessage}
                  </td>
                </tr>
              ) : (
                tableAssets.map((a) => (
                  <tr
                    key={a.id}
                    className="border-t border-border transition-colors hover:bg-accent"
                  >
                    <td className="px-4 py-3 font-medium">
                      <Link
                        href={`/catalog/${a.id}`}
                        className="text-foreground hover:underline"
                      >
                        {a.name}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {labelForAssetType(a.type)}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {formatOwnerShort(a.ownerName)}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {a.departmentName}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      {formatDate(a.updatedAt.toISOString())}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={a.status} />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function SubmissionCard({
  label,
  value,
  active,
  onClick,
}: {
  label: string;
  value: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`card-fulcrum p-5 text-left transition-colors hover:bg-accent ${
        active ? 'border-brand ring-2 ring-brand/25' : ''
      }`}
    >
      <div className="text-sm text-muted-foreground">{label}</div>
      <div className="mt-2 text-3xl font-semibold text-foreground">{value}</div>
    </button>
  );
}
