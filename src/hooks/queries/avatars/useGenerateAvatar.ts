import {
  useMutation,
  useMutationState,
  useQueryClient,
} from '@tanstack/react-query';
import {
  generateAvatar,
  type GenerateAvatarResponse,
} from '@/services/api/avatar.api';
import { useAppDispatch } from '@/store/hooks';
import { setProfile } from '@/store/user/userSlice';
import type { AvatarDescription } from '@/types/avatar';
import { mutationKeys, queryKeys } from '../queryKeys';

export function useGenerateAvatar() {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  const { mutateAsync: generate } = useMutation({
    mutationKey: mutationKeys.generateAvatar(),
    // The avatars of this session stay available when the user opens another
    // page and comes back.
    gcTime: Infinity,
    mutationFn: generateAvatar,
    onSuccess: ({ data }) => {
      dispatch(setProfile({ credits: data?.remainingCredits ?? 0 }));
      queryClient.invalidateQueries({ queryKey: queryKeys.generatedAvatars() });
    },
  });
  return { generate };
}

/** The description of the avatar that the backend makes now, if there is one. */
export function usePendingAvatar(): AvatarDescription | undefined {
  return useMutationState({
    filters: { mutationKey: mutationKeys.generateAvatar(), status: 'pending' },
    select: (mutation) => mutation.state.variables as AvatarDescription,
  }).at(-1);
}

export type SessionAvatar = AvatarDescription & { url: string };

/** The avatars that the user made since the page was loaded. */
export function useSessionAvatars(): SessionAvatar[] {
  return useMutationState({
    filters: { mutationKey: mutationKeys.generateAvatar(), status: 'success' },
    select: (mutation) => {
      const description = mutation.state.variables as AvatarDescription;
      const response = mutation.state.data as GenerateAvatarResponse;
      return (response.data?.generatedAvatarUrls ?? []).map((url) => ({
        ...description,
        url,
      }));
    },
  }).flat();
}
