import { redirect } from 'next/navigation';
import { AdminPageClient } from '@/components/portal/AdminPageClient';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';

export default async function AdminPage() {
  const session = await auth();
  if (session?.user?.role !== 'coe_admin') {
    redirect('/dashboard');
  }

  const [users, departments] = await Promise.all([
    prisma.user.findMany({ orderBy: { name: 'asc' } }),
    prisma.department.findMany({ orderBy: { name: 'asc' } }),
  ]);

  return <AdminPageClient users={users} departments={departments} />;
}
