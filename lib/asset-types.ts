import type { AssetType } from '@/generated/prisma/client';

/** Canonical asset type options for Build, Admin, and filters */
export const ASSET_TYPE_OPTIONS: { value: AssetType; label: string }[] = [
  { value: 'n8n_workflow', label: 'n8n workflow' },
  { value: 'business_artifact', label: 'business artifact' },
  { value: 'interactive_prototype', label: 'interactive prototype' },
  { value: 'microsite', label: 'microsite' },
  { value: 'skill', label: 'skill' },
  { value: 'plugin', label: 'plugin' },
];

export const ASSET_TYPE_LABELS: Record<AssetType, string> = Object.fromEntries(
  ASSET_TYPE_OPTIONS.map((o) => [o.value, o.label])
) as Record<AssetType, string>;

export function labelForAssetType(type: AssetType): string {
  return ASSET_TYPE_LABELS[type];
}
