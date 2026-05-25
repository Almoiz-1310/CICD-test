'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import Help from '@mui/icons-material/Help';
import Search from '@mui/icons-material/Search';
import AppBar from '@mui/material/AppBar';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import InputAdornment from '@mui/material/InputAdornment';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Toolbar from '@mui/material/Toolbar';
import { FulcrumBrandMark } from '@/components/brand/FulcrumBrandMark';
import { ActionFeedbackProvider } from '@/components/portal/ActionFeedback';
import type { UserRole } from '@/generated/prisma/client';
import { hasRole } from '@/lib/roles';

const tabs: { href: string; label: string; exact?: boolean }[] = [
  { href: '/dashboard', label: 'Dashboard', exact: true },
  { href: '/catalog', label: 'Catalog' },
  { href: '/build', label: 'Build' },
  { href: '/training', label: 'Training' },
  { href: '/governance', label: 'Governance' },
];

export function PortalShell({
  children,
  user,
  enablementUrl,
  userMenu,
}: {
  children: React.ReactNode;
  user?: { name?: string | null; role: UserRole };
  enablementUrl?: string | null;
  userMenu?: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const navTabs = [
    ...tabs,
    ...(hasRole(user?.role, ['reviewer', 'coe_admin'])
      ? [
          { href: '/review', label: 'Review' },
          { href: '/measurement', label: 'Measurement' },
        ]
      : []),
    ...(user?.role === 'coe_admin' ? [{ href: '/admin', label: 'Admin' }] : []),
  ];

  return (
    <ActionFeedbackProvider>
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
        <AppBar position="sticky" sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Container maxWidth={false} sx={{ maxWidth: 1400 }}>
            <Toolbar disableGutters sx={{ flexWrap: 'wrap', gap: 2, py: 1 }}>
              <Link href="/dashboard" style={{ textDecoration: 'none' }}>
                <FulcrumBrandMark className="gap-3" labelSize="sm" priority />
              </Link>

              <Stack
                direction="row"
                sx={{
                  flexWrap: 'wrap',
                  order: { xs: 3, lg: 2 },
                  width: { xs: '100%', lg: 'auto' },
                  flex: 1,
                }}
              >
                {navTabs.map((t) => {
                  const isActive = t.exact
                    ? pathname === t.href
                    : pathname.startsWith(t.href);
                  return (
                    <Button
                      key={t.href}
                      component={Link}
                      href={t.href}
                      color={isActive ? 'primary' : 'inherit'}
                      sx={{
                        fontWeight: 700,
                        minWidth: 'auto',
                        px: { xs: 1.5, sm: 2 },
                      }}
                    >
                      {t.label}
                    </Button>
                  );
                })}
              </Stack>

              <Stack
                direction="row"
                spacing={1.5}
                sx={{
                  alignItems: 'center',
                  order: { xs: 2, lg: 3 },
                  ml: { lg: 'auto' },
                }}
              >
                {enablementUrl && (
                  <Button
                    component="a"
                    href={enablementUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outlined"
                    color="secondary"
                    size="small"
                    startIcon={<Help />}
                    sx={{ display: { xs: 'none', sm: 'inline-flex' } }}
                  >
                    Enablement
                  </Button>
                )}
                <TextField
                  size="small"
                  placeholder="Search catalog..."
                  sx={{ display: { xs: 'none', md: 'block' }, width: { md: 200, lg: 240 } }}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <Search fontSize="small" color="action" />
                        </InputAdornment>
                      ),
                      onKeyDown: (e: React.KeyboardEvent) => {
                        if (e.key === 'Enter') {
                          const q = (e.target as HTMLInputElement).value;
                          router.push(`/catalog?q=${encodeURIComponent(q)}`);
                        }
                      },
                    },
                  }}
                />
                {userMenu ?? (
                  <Avatar
                    sx={{
                      width: 36,
                      height: 36,
                      bgcolor: 'primary.main',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                    }}
                  >
                    ??
                  </Avatar>
                )}
              </Stack>
            </Toolbar>
          </Container>
        </AppBar>

        <Container
          maxWidth={false}
          sx={{ maxWidth: 1400, py: 4, minHeight: 'calc(100vh - 72px)' }}
        >
          {children}
        </Container>
      </Box>
    </ActionFeedbackProvider>
  );
}
