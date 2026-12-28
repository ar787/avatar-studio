import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getOwnArtworks } from '@/services/api/artwork.api';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectIsAuthenticated } from '@/store/auth/authSelectors';
import { fetchUserProfile } from '@/store/user/userThunks';
import type { OwnArtwork } from '@/types/artwork';
import { queryKeys } from '../queryKeys';

const REFRESH_INTERVAL_MS = 4000;

const isInProgress = ({ status }: OwnArtwork) =>
  status === 'queued' || status === 'making';

export function useOwnArtworks() {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  const {
    data: ownArtworks = [],
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: queryKeys.ownArtworks(),
    queryFn: async () => {
      const artworks = await getOwnArtworks();
      const known =
        queryClient.getQueryData<OwnArtwork[]>(queryKeys.ownArtworks()) ?? [];
      const inProgress = known.filter(isInProgress).map(({ id }) => id);
      const failed = artworks.filter(({ status }) => status === 'failed');

      if (failed.some(({ id }) => inProgress.includes(id))) {
        dispatch(fetchUserProfile());
      }

      return artworks.filter(
        (artwork) =>
          artwork.status !== 'failed' ||
          known.some(({ id }) => id === artwork.id),
      );
    },
    enabled: isAuthenticated,
    refetchInterval: ({ state }) =>
      state.data?.some(isInProgress) ? REFRESH_INTERVAL_MS : false,
  });

  return {
    ownArtworks,
    hasArtworkInProgress: ownArtworks.some(isInProgress),
    isLoading,
    error,
    refetch,
  };
}
