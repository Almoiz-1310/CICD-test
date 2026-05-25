'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import type { AssetStatus, AssetType } from '@/generated/prisma/client';
import { AssetTable } from '@/components/portal/AssetTable';
import { catalogStatusFilterOptions } from '@/lib/asset-status';
import { ASSET_TYPE_OPTIONS } from '@/lib/asset-types';
import { ChevronDown, Plus, Search } from 'lucide-react';

type AssetRow = {
  id: string;
  name: string;
  type: AssetType;
  status: AssetStatus;
  owner: { name: string; email: string };
  department: { name: string };
  updatedAt: Date;
  toolUsed: string | null;
  isRetroactiveRegistration: boolean;
};

export function CatalogPageClient({
  items,
  total,
  page,
  pageSize,
  departments,
  canReview,
}: {
  items: AssetRow[];
  total: number;
  page: number;
  pageSize: number;
  departments: { id: string; name: string }[];
  canReview: boolean;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const q = searchParams.get('q') ?? '';
  const statusOptions = catalogStatusFilterOptions();

  const setParam = (key: string, value: string) => {
    const p = new URLSearchParams(searchParams.toString());
    if (value) p.set(key, value);
    else p.delete(key);
    p.delete('page');
    router.push(`/catalog?${p.toString()}`);
  };

  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">
            Asset Catalog
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Discover COE assets across every workflow stage at Fulcrum
          </p>
        </div>
        <Link href="/build" className="btn-primary">
          <Plus className="h-4 w-4" />
          Submit asset
        </Link>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative min-w-0 flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setParam('q', e.target.value)}
            placeholder="Search assets..."
            className="w-full rounded-md border border-border bg-card py-2 pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-3 sm:flex-nowrap">
          <FilterSelect
            label="Type"
            value={searchParams.get('type') ?? ''}
            onChange={(v) => setParam('type', v)}
            options={ASSET_TYPE_OPTIONS.map((t) => ({
              value: t.value,
              label: t.label,
            }))}
          />
          <FilterSelect
            label="Department"
            value={searchParams.get('departmentId') ?? ''}
            onChange={(v) => setParam('departmentId', v)}
            wide
            options={departments.map((d) => ({ value: d.id, label: d.name }))}
          />
          <FilterSelect
            label="Status"
            value={searchParams.get('status') ?? ''}
            onChange={(v) => setParam('status', v)}
            options={statusOptions.map((s) => ({
              value: s.key,
              label: s.label,
            }))}
          />
        </div>
      </div>

      <AssetTable rows={items} showTool />

      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>
          Showing {items.length} of {total}
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => {
              const p = new URLSearchParams(searchParams.toString());
              p.set('page', String(page - 1));
              router.push(`/catalog?${p.toString()}`);
            }}
            className="rounded-md border border-border px-3 py-1.5 disabled:opacity-50"
          >
            Previous
          </button>
          <span>
            Page {page} of {totalPages}
          </span>
          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => {
              const p = new URLSearchParams(searchParams.toString());
              p.set('page', String(page + 1));
              router.push(`/catalog?${p.toString()}`);
            }}
            className="rounded-md border border-border px-3 py-1.5 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>

      {canReview && (
        <p className="text-sm">
          <Link href="/review" className="link-brand">
            Open review queue →
          </Link>
        </p>
      )}
    </div>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
  wide = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  wide?: boolean;
}) {
  const isPlaceholder = !value;

  return (
    <div
      className={`relative shrink-0 ${wide ? 'w-[11.5rem]' : 'w-[8.75rem]'}`}
    >
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={label}
        className={`h-10 w-full cursor-pointer truncate appearance-none rounded-md border border-border bg-card py-0 pl-3 pr-9 text-sm outline-none transition-colors focus:ring-2 focus:ring-ring ${
          isPlaceholder ? 'text-muted-foreground' : 'text-foreground'
        }`}
      >
        <option value="">{label}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value} className="text-foreground">
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute top-1/2 right-2.5 h-4 w-4 -translate-y-1/2 text-muted-foreground"
        aria-hidden
      />
    </div>
  );
}
