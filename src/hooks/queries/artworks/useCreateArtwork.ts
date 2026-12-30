import { useMutation, useQueryClient } from '@tanstack/react-query';
import { trackArtworkCreation } from '@/services/analytics';
import { createArtwork } from '@/services/api/artwork.api';
import { useAppDispatch } from '@/store/hooks';
import { setProfile } from '@/store/user/userSlice';
import type { OwnArtwork } from '@/types/artwork';
import { queryKeys } from '../queryKeys';

export function useCreateArtwork() {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  const { mutateAsync: create, isPending } = useMutation({
    mutationFn: createArtwork,
    onSuccess: async ({ artwork, remainingCredits }, { style }) => {
      trackArtworkCreation(style);
      dispatch(setProfile({ credits: remainingCredits }));
      await queryClient.cancelQueries({ queryKey: queryKeys.ownArtworks() });
      queryClient.setQueryData<OwnArtwork[]>(
        queryKeys.ownArtworks(),
        (artworks = []) => [
          artwork,
          ...artworks.filter(({ status }) => status !== 'failed'),
        ],
      );
    },
    onError: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.ownArtworks() });
    },
  });
  return { create, isPending };
}
