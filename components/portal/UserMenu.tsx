'use client';

import Logout from '@mui/icons-material/Logout';
import { signOut } from 'next-auth/react';
import IconButton from '@mui/material/IconButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Typography from '@mui/material/Typography';
import { useState } from 'react';
import type { UserRole } from '@/generated/prisma/client';

const roleLabels: Record<UserRole, string> = {
  employee: 'Employee',
  reviewer: 'COE Reviewer',
  coe_admin: 'COE Admin',
  read_only: 'Read only',
};

export function UserMenu({
  name,
  role,
  initials,
}: {
  name?: string | null;
  role: UserRole;
  initials: string;
}) {
  const [anchor, setAnchor] = useState<null | HTMLElement>(null);
  const open = Boolean(anchor);

  return (
    <>
      <IconButton
        onClick={(e) => setAnchor(e.currentTarget)}
        aria-label="Account menu"
        size="small"
        sx={{
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
          width: 36,
          height: 36,
          fontSize: '0.75rem',
          fontWeight: 700,
          '&:hover': { bgcolor: 'primary.dark' },
        }}
      >
        {initials}
      </IconButton>
      <Menu
        anchorEl={anchor}
        open={open}
        onClose={() => setAnchor(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{ paper: { sx: { minWidth: 224 } } }}
      >
        <MenuItem disabled sx={{ opacity: 1, cursor: 'default' }}>
          <div>
            <Typography variant="body2" sx={{ fontWeight: 600 }} noWrap>
              {name ?? 'User'}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {roleLabels[role]}
            </Typography>
          </div>
        </MenuItem>
        <MenuItem
          onClick={() => signOut({ callbackUrl: '/login' })}
        >
          <ListItemIcon>
            <Logout fontSize="small" />
          </ListItemIcon>
          Log out
        </MenuItem>
      </Menu>
    </>
  );
}
