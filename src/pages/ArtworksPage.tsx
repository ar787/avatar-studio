import Stack from '@mui/material/Stack';

import ArtworkCards from '@/components/Artworks/ArtworkCards';
import CreateArtworkCard from '@/components/Artworks/CreateArtworkCard';
import OwnArtworksRow from '@/components/Artworks/OwnArtworksRow';
import EmptyState from '@/components/EmptyState';
import LoadErrorState from '@/components/LoadErrorState';
import LoadingIndicator from '@/components/LoadingIndicator';
import { PageHeader } from '@/components/PageHeader';
import Questions from '@/components/Questions';
import Section from '@/components/Section';
import { ARTWORK_QUESTIONS } from '@/content/facts';
import {
  useArtworks,
  useArtworkSettings,
  useOwnArtworks,
} from '@/hooks/queries/artworks';
import Link from '@ui/components/Link';
import { ArtworksIcon } from '@ui/icons';

export default function ArtworksPage() {
  const { settings } = useArtworkSettings();
  const { ownArtworks } = useOwnArtworks();

  return (
    <>
      <PageHeader
        title="Steam artworks"
        subtitle="Free animated artworks for your profile showcase, from Steam level 10"
      />
      <Stack spacing={3.5}>
        {settings?.isCreateAvailable !== false && (
          <CreateArtworkCard price={settings?.price} />
        )}
        {ownArtworks.length > 0 && <OwnArtworksRow artworks={ownArtworks} />}
        <Explore />
        <div>
          <Questions questions={ARTWORK_QUESTIONS} />
          <Link
            to="/guides/$guideSlug"
            params={{ guideSlug: 'steam-artwork' }}
            sx={{ display: 'inline-block', mt: 1.5 }}
          >
            Read the full guide for Steam artwork
          </Link>
        </div>
      </Stack>
    </>
  );
}

function Explore() {
  const { artworks, isLoading, error, refetch } = useArtworks();

  return (
    <Section title="Explore">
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

      <ArtworkCards artworks={artworks} />
    </Section>
  );
}
