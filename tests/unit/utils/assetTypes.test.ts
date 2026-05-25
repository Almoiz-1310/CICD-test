import { describe, expect, it } from 'vitest';
import {
  ASSET_TYPE_LABELS,
  ASSET_TYPE_OPTIONS,
  labelForAssetType,
} from '@/lib/asset-types';

describe('asset-types', () => {
  it('exposes the V1 asset types from the PRD', () => {
    expect(ASSET_TYPE_OPTIONS.map((o) => o.value)).toEqual([
      'n8n_workflow',
      'business_artifact',
      'interactive_prototype',
      'microsite',
      'skill',
      'plugin',
    ]);
  });

  it('every option has a non-empty label', () => {
    for (const opt of ASSET_TYPE_OPTIONS) {
      expect(opt.label.length).toBeGreaterThan(0);
    }
  });

  it('ASSET_TYPE_LABELS mirrors ASSET_TYPE_OPTIONS', () => {
    for (const opt of ASSET_TYPE_OPTIONS) {
      expect(ASSET_TYPE_LABELS[opt.value]).toBe(opt.label);
    }
  });

  it('labelForAssetType returns the human-readable label', () => {
    expect(labelForAssetType('n8n_workflow')).toBe('n8n workflow');
    expect(labelForAssetType('business_artifact')).toBe('business artifact');
    expect(labelForAssetType('plugin')).toBe('plugin');
  });
});
