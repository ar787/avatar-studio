import type { QueryClient } from '@tanstack/react-query';

import { artworksQuery } from '@/hooks/queries/artworks';
import type { Artwork } from '@/types/artwork';
import { ARTWORK_DESCRIPTIONS } from './artworkDescriptions';

const RELATED_COUNT = 10;

export const describeArtwork = ({ id }: Artwork) =>
  ARTWORK_DESCRIPTIONS[id] ?? '';

export const loadArtworks = (queryClient: QueryClient) =>
  queryClient.ensureQueryData(artworksQuery);

export const findRelatedArtworks = (artworks: Artwork[], artwork: Artwork) => {
  const next = artworks.indexOf(artwork) + 1;
  return [...artworks.slice(next), ...artworks.slice(0, next - 1)].slice(
    0,
    RELATED_COUNT,
  );
};
