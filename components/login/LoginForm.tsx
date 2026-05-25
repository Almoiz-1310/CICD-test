'use client';

import { signIn } from 'next-auth/react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Paper from '@mui/material/Paper';
import Select from '@mui/material/Select';
import Typography from '@mui/material/Typography';
import { useState } from 'react';

export function LoginOktaButton() {
  return (
    <Button
      variant="contained"
      color="primary"
      fullWidth
      size="large"
      onClick={() => signIn('okta', { callbackUrl: '/dashboard' })}
    >
      Continue with Okta
    </Button>
  );
}

export function LoginDevForm() {
  const [email, setEmail] = useState('gabe.s@fulcrum.test');

  return (
    <Box sx={{ mt: 3, pt: 3, borderTop: 1, borderColor: 'divider' }}>
      <Typography
        variant="caption"
        color="text.secondary"
        sx={{
          fontWeight: 700,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
        }}
      >
        Development login
      </Typography>
      <FormControl fullWidth size="small" sx={{ mt: 2 }}>
        <InputLabel id="dev-user-label">User</InputLabel>
        <Select
          labelId="dev-user-label"
          label="User"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        >
          <MenuItem value="gabe.s@fulcrum.test">Gabe (employee)</MenuItem>
          <MenuItem value="reviewer@fulcrum.test">COE Reviewer</MenuItem>
          <MenuItem value="admin@fulcrum.test">COE Admin</MenuItem>
        </Select>
      </FormControl>
      <Button
        variant="outlined"
        color="secondary"
        fullWidth
        size="large"
        sx={{ mt: 2 }}
        onClick={() =>
          signIn('credentials', { email, callbackUrl: '/dashboard' })
        }
      >
        Dev sign in
      </Button>
    </Box>
  );
}

export function LoginCard({
  oktaConfigured,
  devMode,
}: {
  oktaConfigured: boolean;
  devMode: boolean;
}) {
  return (
    <Paper elevation={1} sx={{ p: 4, width: '100%', maxWidth: 440 }}>
      <Typography variant="h5" sx={{ fontWeight: 700 }} gutterBottom>
        Sign in
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        Fulcrum employees only. Access is managed via Okta SSO.
      </Typography>
      {oktaConfigured && <LoginOktaButton />}
      {devMode && <LoginDevForm />}
    </Paper>
  );
}
