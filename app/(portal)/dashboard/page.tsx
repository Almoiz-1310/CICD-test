import type { Metadata } from 'next';
import { CoeDashboardPage } from '@/components/portal/CoeDashboardPage';
import { EmployeeDashboardPage } from '@/components/portal/EmployeeDashboardPage';
import { auth } from '@/lib/auth';
import {
  getDashboardPageData,
  getEmployeeDashboardData,
} from '@/lib/data/dashboard';
import { pageTitle } from '@/lib/site';

export const metadata: Metadata = {
  title: pageTitle('Dashboard'),
  description: 'COE KPI overview and getting started.',
};

export default async function DashboardRoute() {
  const session = await auth();
  const role = session?.user?.role ?? 'employee';

  if (role === 'reviewer' || role === 'coe_admin') {
    const { metrics, recent } = await getDashboardPageData();
    return (
      <CoeDashboardPage
        metrics={{
          ...metrics,
          lastUpdated: metrics.lastUpdated,
        }}
        recent={recent.map((r) => ({
          id: r.id,
          eventType: r.eventType,
          createdAt: r.createdAt,
          actor: r.actor,
        }))}
      />
    );
  }

  const userId = session?.user?.id;
  if (!userId) {
    return null;
  }

  const { submissions, myAssets, recentAssets } =
    await getEmployeeDashboardData(userId);
  return (
    <EmployeeDashboardPage
      submissions={submissions}
      myAssets={myAssets}
      recentAssets={recentAssets}
    />
  );
}
