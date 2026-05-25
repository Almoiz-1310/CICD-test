import type { AssetStatus } from '@/generated/prisma/client';
import { StatusBadge } from '@/components/portal/StatusBadge';

/** @deprecated Use StatusBadge — labels are standardized for all roles */
export function EmployeeStatusBadge({ status }: { status: AssetStatus }) {
  return <StatusBadge status={status} />;
}
