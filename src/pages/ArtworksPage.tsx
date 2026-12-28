import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import ArtworkCard from '@/components/Artworks/ArtworkCard';
import CreateArtworkCard from '@/components/Artworks/CreateArtworkCard';
import OwnArtworksRow from '@/components/Artworks/OwnArtworksRow';
import EmptyState from '@/components/EmptyState';
import LoadErrorState from '@/components/LoadErrorState';
import LoadingIndicator from '@/components/LoadingIndicator';
import { PageHeader } from '@/components/PageHeader';
import {
  useArtworks,
  useArtworkSettings,
  useOwnArtworks,
} from '@/hooks/queries/artworks';
import { ArtworksIcon } from '@ui/icons';

export default function ArtworksPage() {
  const { settings } = useArtworkSettings();
  const { ownArtworks } = useOwnArtworks();

  return (
    <>
      <PageHeader
        title="Steam artworks"
        subtitle="For your profile showcase, from Steam level 10"
      />
      <Stack spacing={3.5}>
        {settings?.isCreateAvailable !== false && (
          <CreateArtworkCard price={settings?.price} />
        )}
        {ownArtworks.length > 0 && <OwnArtworksRow artworks={ownArtworks} />}
        <Explore />
      </Stack>
    </>
  );
}

function Explore() {
  const { artworks, isLoading, error, refetch } = useArtworks();

  return (
    <section>
      <Typography variant="h3" component="h2" sx={{ mb: 1.25 }}>
        Explore
      </Typography>

      {isLoading && <LoadingIndicator />}

      {error && (
        <LoadErrorState
          title="Can't load the artworks"
          onRetry={() => refetch()}
        />
      )}

      {!isLoading && !error && artworks.length === 0 && (
        <EmptyState
          icon={<ArtworksIcon sx={{ fontSize: 44, color: 'text.secondary' }} />}
          title="No artworks yet"
          description="New artworks will show here."
        />
      )}

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: 'repeat(2, minmax(0, 1fr))',
            sm: 'repeat(3, minmax(0, 1fr))',
            md: 'repeat(5, minmax(0, 1fr))',
          },
          columnGap: { xs: 1, md: 1.5 },
          rowGap: 1.5,
        }}
      >
        {artworks.map((artwork) => (
          <ArtworkCard key={artwork.id} artwork={artwork} />
        ))}
      </Box>
    </section>
  );
}
