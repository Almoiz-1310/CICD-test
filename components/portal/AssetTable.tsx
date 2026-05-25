import Link from 'next/link';
import type { AssetStatus, AssetType } from '@/generated/prisma/client';
import { StatusBadge } from '@/components/portal/StatusBadge';
import { labelForAssetType } from '@/lib/asset-types';
import { formatDate } from '@/lib/format';

type Row = {
  id: string;
  name: string;
  type: AssetType;
  status: AssetStatus;
  owner: { name: string; email: string };
  department: { name: string };
  updatedAt: Date;
  toolUsed?: string | null;
  isRetroactiveRegistration?: boolean;
};

export function AssetTable({
  rows,
  showTool = false,
}: {
  rows: Row[];
  showTool?: boolean;
}) {
  return (
    <div className="card-fulcrum overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-secondary/60 text-left text-xs font-medium uppercase tracking-wide text-muted-foreground">
          <tr>
            <th className="px-4 py-3">Name</th>
            <th className="px-4 py-3">Type</th>
            {showTool && <th className="px-4 py-3">Tool</th>}
            <th className="px-4 py-3">Owner</th>
            <th className="px-4 py-3">Department</th>
            <th className="px-4 py-3">Updated</th>
            <th className="px-4 py-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td
                colSpan={showTool ? 7 : 6}
                className="px-4 py-8 text-center text-muted-foreground"
              >
                No assets match this filter.
              </td>
            </tr>
          ) : (
            rows.map((a) => (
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
                  {a.isRetroactiveRegistration && (
                    <span className="ml-2 text-xs text-muted-foreground">
                      (retroactive)
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {labelForAssetType(a.type)}
                </td>
                {showTool && (
                  <td className="px-4 py-3 text-muted-foreground">
                    {a.toolUsed ?? '—'}
                  </td>
                )}
                <td className="px-4 py-3 text-muted-foreground">
                  <div>{a.owner.name}</div>
                  <a
                    href={`mailto:${a.owner.email}`}
                    className="text-xs text-primary hover:underline"
                  >
                    {a.owner.email}
                  </a>
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {a.department.name}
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
  );
}
