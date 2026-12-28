import { useParams } from '@tanstack/react-router';

import ArtworkGone from '@/components/Artworks/ArtworkGone';
import OwnArtworkDetails from '@/components/Artworks/OwnArtworkDetails';
import LoadErrorState from '@/components/LoadErrorState';
import LoadingIndicator from '@/components/LoadingIndicator';
import { PageHeader } from '@/components/PageHeader';
import { useOwnArtworks } from '@/hooks/queries/artworks';

export default function OwnArtworkPage() {
  const { artworkId } = useParams({
    from: '/_layout/artworks/library/$artworkId',
  });
  const { ownArtworks, isLoading, error, refetch } = useOwnArtworks();
  const artwork = ownArtworks.find(({ id }) => id === artworkId);

  return (
    <>
      <PageHeader title="Your artwork" backTo="/artworks" />

      {isLoading && <LoadingIndicator />}

      {error && !artwork && (
        <LoadErrorState
          title="Can't load your artwork"
          onRetry={() => refetch()}
        />
      )}

      {!isLoading && !error && !artwork && <ArtworkGone />}

      {artwork && <OwnArtworkDetails key={artwork.id} artwork={artwork} />}
    </>
  );
}
