import { queryOptions, useQuery } from '@tanstack/react-query';
import { getArtworks } from '@/services/api/artwork.api';
import { queryKeys } from '../queryKeys';

export const artworksQuery = queryOptions({
  queryKey: queryKeys.artworks(),
  queryFn: getArtworks,
});

export function useArtworks() {
  const {
    data: artworks = [],
    isLoading,
    error,
    refetch,
  } = useQuery(artworksQuery);
  return { artworks, isLoading, error, refetch };
}
