import { describe, expect, it } from 'vitest';
import {
  ASSET_STATUSES,
  CATALOG_DEFAULT_STATUSES,
  CATALOG_STATUS_FILTERS,
  MY_SUBMISSION_BUCKETS,
  MY_SUBMISSION_CARD_KEYS,
  MY_SUBMISSION_STATUSES,
  STATUS_BADGE,
  STATUS_LABELS,
  catalogStatusFilterOptions,
  isAssetStatus,
  mySubmissionCardLabel,
  resolveCatalogStatusFilter,
  statusLabel,
} from '@/lib/asset-status';

describe('asset-status / labels & badges', () => {
  it('every AssetStatus has a label and badge class', () => {
    for (const s of ASSET_STATUSES) {
      expect(STATUS_LABELS[s]).toBeTruthy();
      expect(STATUS_BADGE[s]).toBeTruthy();
    }
  });

  it('statusLabel returns the same value as the labels map', () => {
    for (const s of ASSET_STATUSES) {
      expect(statusLabel(s)).toBe(STATUS_LABELS[s]);
    }
  });
});

describe('asset-status / type guards', () => {
  it.each(ASSET_STATUSES)('isAssetStatus("%s") is true', (s) => {
    expect(isAssetStatus(s)).toBe(true);
  });

  it.each(['', 'unknown', 'APPROVED', 'in_review'])(
    'isAssetStatus rejects invalid value "%s"',
    (s) => {
      expect(isAssetStatus(s)).toBe(false);
    }
  );
});

describe('asset-status / catalog filters', () => {
  it('catalogStatusFilterOptions returns a fresh copy of CATALOG_STATUS_FILTERS', () => {
    const a = catalogStatusFilterOptions();
    const b = catalogStatusFilterOptions();
    expect(a).toEqual(CATALOG_STATUS_FILTERS);
    expect(a).not.toBe(b);
  });

  it('resolveCatalogStatusFilter narrows when status is valid', () => {
    expect(resolveCatalogStatusFilter('approved')).toEqual(['approved']);
    expect(resolveCatalogStatusFilter('under_review')).toEqual([
      'under_review',
    ]);
  });

  it('resolveCatalogStatusFilter falls back to defaults for invalid / missing values', () => {
    expect(resolveCatalogStatusFilter(undefined)).toEqual(
      CATALOG_DEFAULT_STATUSES
    );
    expect(resolveCatalogStatusFilter('not-a-status')).toEqual(
      CATALOG_DEFAULT_STATUSES
    );
    expect(resolveCatalogStatusFilter('')).toEqual(CATALOG_DEFAULT_STATUSES);
  });
});

describe('asset-status / my-submission cards', () => {
  it('exposes 5 card keys covering non-decommissioned states', () => {
    expect(MY_SUBMISSION_CARD_KEYS).toHaveLength(5);
    expect(MY_SUBMISSION_CARD_KEYS).not.toContain('decommissioned');
  });

  it('every card key has a non-empty bucket', () => {
    for (const key of MY_SUBMISSION_CARD_KEYS) {
      expect(MY_SUBMISSION_BUCKETS[key].length).toBeGreaterThan(0);
    }
  });

  it('MY_SUBMISSION_STATUSES is the union of card keys + decommissioned', () => {
    expect(MY_SUBMISSION_STATUSES).toContain('decommissioned');
    for (const key of MY_SUBMISSION_CARD_KEYS) {
      expect(MY_SUBMISSION_STATUSES).toContain(key);
    }
  });

  it('mySubmissionCardLabel returns the matching status label', () => {
    expect(mySubmissionCardLabel('draft')).toBe(STATUS_LABELS.draft);
    expect(mySubmissionCardLabel('rework_requested')).toBe(
      STATUS_LABELS.rework_requested
    );
  });
});
