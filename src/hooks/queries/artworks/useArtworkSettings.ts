import { useQuery } from '@tanstack/react-query';
import { getArtworkSettings } from '@/services/api/artwork.api';
import { queryKeys } from '../queryKeys';

export function useArtworkSettings() {
  const { data: settings } = useQuery({
    queryKey: queryKeys.artworkSettings(),
    queryFn: getArtworkSettings,
  });
  return { settings };
}
