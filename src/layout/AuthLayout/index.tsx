import type React from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { Link } from '@tanstack/react-router';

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
  return (
    <Box
      component="main"
      sx={{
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
