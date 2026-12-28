import React from 'react';

import type { Artwork } from '@/types/artwork';
import ArtworkView from './ArtworkView';
import { TileLink } from './TileLink';

type ArtworkCardProps = {
  artwork: Artwork;
};

function ArtworkCard({ artwork }: Readonly<ArtworkCardProps>) {
  return (
    <TileLink
      to="/artworks/$artworkId"
      params={{ artworkId: artwork.id }}
      aria-label={`Open artwork: ${artwork.name}`}
    >
      <ArtworkView media={artwork} alt={artwork.name} />
    </TileLink>
  );
}

export default React.memo(ArtworkCard);
