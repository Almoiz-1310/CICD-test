import { FulcrumBrandMark } from '@/components/brand/FulcrumBrandMark';
import { LoginCard } from '@/components/login/LoginForm';
import Box from '@mui/material/Box';

export default function LoginPage() {
  const devMode = process.env.AUTH_DEV_MODE === 'true';
  const oktaConfigured =
    !!process.env.AUTH_OKTA_ID &&
    !!process.env.AUTH_OKTA_SECRET &&
    !!process.env.AUTH_OKTA_ISSUER;

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.paper',
        px: 3,
        py: 6,
      }}
    >
      <FulcrumBrandMark className="mb-5 gap-3" priority />
      <LoginCard oktaConfigured={oktaConfigured} devMode={devMode} />
    </Box>
  );
}
