import type React from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import {
  Link,
  useCanGoBack,
  useLocation,
  useNavigate,
  useRouter,
} from '@tanstack/react-router';

import GlassIconButton from '@ui/components/GlassIconButton';

type AuthLayoutProps = {
  children: React.ReactNode;
  submitAction: React.ReactNode;
  footer: React.ReactNode;
  title: string;
};
export default function AuthLayout({
  title,
  submitAction,
  footer,
  children,
}: Readonly<AuthLayoutProps>) {
  const router = useRouter();
  const navigate = useNavigate();
  const canGoBack = useCanGoBack();
  const hasSignedOut = useLocation({
    select: ({ state }) => state.hasSignedOut === true,
  });

  const handleBack = () => {
    if (canGoBack && !hasSignedOut) {
      router.history.back();
      return;
    }
    navigate({ to: '/', replace: true });
  };

  return (
    <Box
      component="main"
      sx={{
        position: 'relative',
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 3,
        px: 2,
        py: 4,
      }}
    >
      <GlassIconButton
        aria-label="Go back"
        onClick={handleBack}
        sx={{
          position: 'absolute',
          top: 'calc(12px + env(safe-area-inset-top))',
          left: { xs: 16, sm: 24 },
        }}
      >
        <ChevronLeftIcon />
      </GlassIconButton>
      <Stack alignItems="center" spacing={2}>
        <Link to="/" aria-label="MyProfileAvatar" style={{ lineHeight: 0 }}>
          <img src="/app-icon.png" alt="" width={72} height={72} />
        </Link>
        <Typography variant="h1" textAlign="center">
          {title}
        </Typography>
      </Stack>
      <Paper
        elevation={0}
        sx={{
          width: '100%',
          maxWidth: 420,
          p: { xs: 2.5, sm: 3 },
          borderRadius: '24px',
        }}
      >
        <Stack spacing={2.5}>
          {children}
          {submitAction}
          {footer}
        </Stack>
      </Paper>
    </Box>
  );
}
