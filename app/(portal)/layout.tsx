import { PortalShell } from '@/components/portal/PortalShell';
import { UserMenu } from '@/components/portal/UserMenu';
import { auth } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export default async function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  const enablementUrl = process.env.ENABLEMENT_AGENT_URL ?? null;

  const initials = session?.user?.name
    ? session.user.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : '??';

  return (
    <PortalShell
      user={
        session?.user
          ? { name: session.user.name, role: session.user.role }
          : undefined
      }
      enablementUrl={enablementUrl}
      userMenu={
        session?.user ? (
          <UserMenu
            name={session.user.name}
            role={session.user.role}
            initials={initials}
          />
        ) : undefined
      }
    >
      {children}
    </PortalShell>
  );
}
