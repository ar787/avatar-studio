import { useEffect } from 'react';
import Box from '@mui/material/Box';

import Credits from '@/components/Credits';
import { PageHeader } from '@/components/PageHeader';
import { useArtworkSettings } from '@/hooks/queries/artworks';
import { trackCreditsView } from '@/services/analytics';

export default function CreditsPage() {
  const { settings } = useArtworkSettings();
  const artworkUse = settings ? ` An artwork uses ${settings.price}.` : '';

  useEffect(() => {
    trackCreditsView();
  }, []);

  return (
    <Box sx={{ maxWidth: 480, mx: 'auto' }}>
      <PageHeader
        title="Get more credits"
        subtitle={`An avatar uses 1 credit.${artworkUse} Credits never expire.`}
        backTo="/"
      />
      <Credits />
    </Box>
  );
}
