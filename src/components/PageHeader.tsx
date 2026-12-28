import type { ReactNode } from 'react';
import {
  useCanGoBack,
  useNavigate,
  useRouter,
  type LinkProps,
} from '@tanstack/react-router';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';

import GlassIconButton from '@ui/components/GlassIconButton';

type PageHeaderProps = {
  title: string;
  subtitle?: string;
  backTo?: LinkProps['to'];
  action?: ReactNode;
};

export function PageHeader({
  title,
  subtitle,
  backTo,
  action,
}: Readonly<PageHeaderProps>) {
  const router = useRouter();
  const navigate = useNavigate();
  const canGoBack = useCanGoBack();

  const handleBack = () => {
    if (canGoBack) {
      router.history.back();
      return;
    }
    navigate({ to: backTo, replace: true });
  };

  return (
    <Box sx={{ mb: 2.5 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
        {backTo && (
          <GlassIconButton
            size="small"
            aria-label="Go back"
            onClick={handleBack}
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
      {subtitle && (
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          {subtitle}
        </Typography>
      )}
    </Box>
  );
}
