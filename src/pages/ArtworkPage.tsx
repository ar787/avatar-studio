import { useParams } from '@tanstack/react-router';

import ArtworkDetails from '@/components/Artworks/ArtworkDetails';
import ArtworkGone from '@/components/Artworks/ArtworkGone';
import LoadErrorState from '@/components/LoadErrorState';
import LoadingIndicator from '@/components/LoadingIndicator';
import { PageHeader } from '@/components/PageHeader';
import { useArtworks } from '@/hooks/queries/artworks';

export default function ArtworkPage() {
  const { artworkId } = useParams({ from: '/_layout/artworks/$artworkId' });
  const { artworks, isLoading, error, refetch } = useArtworks();
  const artwork = artworks.find(({ id }) => id === artworkId);

  return (
    <>
      <PageHeader title={artwork?.name ?? 'Artwork'} backTo="/artworks" />

      {isLoading && <LoadingIndicator />}

      {error && (
        <LoadErrorState
          title="Can't load the artwork"
          onRetry={() => refetch()}
        />
      )}

      {!isLoading && !error && !artwork && <ArtworkGone />}

      {artwork && (
        <ArtworkDetails
          media={artwork}
          name={artwork.name}
          fileName={artwork.id}
        />
      )}
    </>
  );
}
