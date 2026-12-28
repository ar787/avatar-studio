import { useQuery } from '@tanstack/react-query';
import { getArtworks } from '@/services/api/artwork.api';
import { queryKeys } from '../queryKeys';

export function useArtworks() {
  const {
    data: artworks = [],
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: queryKeys.artworks(),
    queryFn: getArtworks,
  });
  return { artworks, isLoading, error, refetch };
}
