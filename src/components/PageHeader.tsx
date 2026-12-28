import type { ReactNode } from 'react';
import { useRouter } from '@tanstack/react-router';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';

import GlassIconButton from '@ui/components/GlassIconButton';

type PageHeaderProps = {
  title: string;
  /** For a page that is not one of the main tabs. */
  showsBack?: boolean;
  action?: ReactNode;
};

export function PageHeader({
  title,
  showsBack = false,
  action,
}: Readonly<PageHeaderProps>) {
  const router = useRouter();

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5 }}>
      {showsBack && (
        <GlassIconButton
          size="small"
          aria-label="Go back"
          onClick={() => router.history.back()}
        >
          <ChevronLeftIcon />
        </GlassIconButton>
      )}
      <Typography
        variant="h1"
        sx={{ minWidth: 0, overflowWrap: 'anywhere', textWrap: 'balance' }}
      >
        {title}
      </Typography>
      {action}
    </Box>
  );
}
