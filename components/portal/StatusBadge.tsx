import type { AssetStatus } from '@/generated/prisma/client';
import { STATUS_BADGE, STATUS_LABELS } from '@/lib/asset-status';

export function StatusBadge({ status }: { status: AssetStatus }) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full px-3 py-0.5 text-xs font-medium ${STATUS_BADGE[status]}`}
    >
      {STATUS_LABELS[status]}
    </span>
  );
}
