import type { AssetStatus } from '@/generated/prisma/client';

export const ASSET_STATUSES: AssetStatus[] = [
  'draft',
  'submitted',
  'under_review',
  'approved',
  'rework_requested',
  'decommissioned',
];

export const STATUS_LABELS: Record<AssetStatus, string> = {
  draft: 'Draft',
  submitted: 'Submitted',
  under_review: 'Under Review',
  approved: 'Approved',
  rework_requested: 'Rework Requested',
  decommissioned: 'Decommissioned',
};

export const STATUS_BADGE: Record<AssetStatus, string> = {
  draft: 'bg-muted text-muted-foreground',
  submitted: 'bg-sky-100 text-sky-900',
  under_review: 'bg-amber-100 text-amber-900',
  approved: 'bg-emerald-100 text-emerald-900',
  rework_requested: 'bg-orange-100 text-orange-900',
  decommissioned: 'bg-secondary text-muted-foreground',
};

export type StatusFilter = AssetStatus;

export const CATALOG_STATUS_FILTERS: { key: StatusFilter; label: string }[] =
  ASSET_STATUSES.map((key) => ({ key, label: STATUS_LABELS[key] }));

export function isAssetStatus(value: string): value is AssetStatus {
  return (ASSET_STATUSES as string[]).includes(value);
}

export function statusLabel(status: AssetStatus): string {
  return STATUS_LABELS[status];
}

export function catalogStatusFilterOptions(): { key: string; label: string }[] {
  return [...CATALOG_STATUS_FILTERS];
}

/** Default catalog visibility: all workflow states. */
export const CATALOG_DEFAULT_STATUSES: AssetStatus[] = [...ASSET_STATUSES];

export function resolveCatalogStatusFilter(
  statusParam: string | undefined
): AssetStatus[] {
  if (statusParam && isAssetStatus(statusParam)) {
    return [statusParam];
  }
  return CATALOG_DEFAULT_STATUSES;
}

export const MY_SUBMISSION_BUCKETS: Record<
  Exclude<AssetStatus, 'decommissioned'>,
  AssetStatus[]
> = {
  draft: ['draft'],
  submitted: ['submitted'],
  under_review: ['under_review'],
  approved: ['approved'],
  rework_requested: ['rework_requested'],
};

export type MySubmissionCardKey = keyof typeof MY_SUBMISSION_BUCKETS;

export const MY_SUBMISSION_CARD_KEYS: MySubmissionCardKey[] = [
  'draft',
  'submitted',
  'under_review',
  'approved',
  'rework_requested',
];

/** @deprecated Use MY_SUBMISSION_CARD_KEYS */
export const MY_SUBMISSION_FILTER_KEYS = MY_SUBMISSION_CARD_KEYS;

export const MY_SUBMISSION_STATUSES: AssetStatus[] = [
  ...MY_SUBMISSION_CARD_KEYS,
  'decommissioned',
];

export function mySubmissionCardLabel(key: MySubmissionCardKey): string {
  return STATUS_LABELS[key];
}
