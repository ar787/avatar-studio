import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import LoadErrorState from '@/components/LoadErrorState';
import LoadingIndicator from '@/components/LoadingIndicator';
import { useArtworkSettings } from '@/hooks/queries/artworks';
import { useBuyCredits, useCreditPacks } from '@/hooks/queries/credits';
import { selectIsAuthenticated } from '@/store/auth/authSelectors';
import { useAppSelector } from '@/store/hooks';
import Button from '@ui/components/Button';
import CreditPackOption from './CreditPackOption';

const DEFAULT_PACK_ID = 'credits_60';

export default function Credits() {
  const navigate = useNavigate();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const { settings } = useArtworkSettings();
  const { packs, isLoading, error, refetch } = useCreditPacks();
  const { buy, isBuying } = useBuyCredits();
  const [selectedId, setSelectedId] = useState(DEFAULT_PACK_ID);

  if (isLoading) return <LoadingIndicator />;
  if (error) {
    return (
      <LoadErrorState
        title="Can't load the credit packs"
        onRetry={() => refetch()}
      />
    );
  }

  const selectedPack = packs.find(({ id }) => id === selectedId) ?? packs[0];

  const handleBuy = () => {
    if (!isAuthenticated) {
      navigate({ to: '/sign-in', search: { redirect: '/credits' } });
      return;
    }
    buy(selectedPack);
  };

  return (
    <Stack spacing={3}>
      <Stack role="radiogroup" aria-label="Credit packs" spacing={1.5}>
        {packs.map((pack) => (
          <CreditPackOption
            key={pack.id}
            pack={pack}
            artworkPrice={settings?.price}
            selected={pack.id === selectedPack.id}
            disabled={isBuying}
            onSelect={() => setSelectedId(pack.id)}
          />
        ))}
      </Stack>

      <Button size="large" fullWidth loading={isBuying} onClick={handleBuy}>
        {isAuthenticated
          ? `Buy ${selectedPack.credits} credits`
          : 'Sign in to buy credits'}
      </Button>

      <Box sx={{ textAlign: 'center' }}>
        <Typography variant="caption" component="p" color="text.secondary">
          One-time purchase. No subscription.
        </Typography>
        <Typography variant="caption" component="p" color="text.secondary">
          When you buy, you accept the{' '}
          <Link href="/terms" color="primary.light" underline="none">
            terms
          </Link>
          . You can get a{' '}
          <Link href="/refunds" color="primary.light" underline="none">
            refund in 14 days
          </Link>
          .
        </Typography>
      </Box>
    </Stack>
  );
}
