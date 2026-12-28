import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';

import { useNotification } from '@/hooks';
import {
  useArtworkSettings,
  useCreateArtwork,
  useOwnArtworks,
} from '@/hooks/queries/artworks';
import {
  DailyLimitError,
  InsufficientCreditsError,
} from '@/services/api/artwork.api';
import { ContentPolicyError } from '@/services/api/avatar.api';
import { clearDraft } from '@/store/artworkDraft/artworkDraftSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectUserProfile } from '@/store/user/userSelectors';
import { fetchUserProfile } from '@/store/user/userThunks';
import type { ArtworkDescription } from '@/types/artwork';

export const BLOCKED_MESSAGE =
  "We can't make that one. Artworks can't show real people, famous characters or graphic content.";

export function useArtworkOrder() {
  const navigate = useNavigate();
  const notify = useNotification();
  const dispatch = useAppDispatch();
  const credits = useAppSelector(selectUserProfile)?.credits;
  const { settings } = useArtworkSettings();
  const { hasArtworkInProgress } = useOwnArtworks();
  const { create, isPending } = useCreateArtwork();
  const [isBlocked, setIsBlocked] = useState(false);

  const price = settings?.price;
  const isShortOfCredits =
    price !== undefined && credits !== undefined && credits < price;

  const order = async ({ prompt, style, avatarId }: ArtworkDescription) => {
    if (hasArtworkInProgress) {
      notify.info('Wait until your other artwork is ready.');
      return;
    }

    setIsBlocked(false);

    try {
      const { artwork } = await create({ prompt, style, avatarId });
      dispatch(clearDraft());
      navigate({
        to: '/artworks/library/$artworkId',
        params: { artworkId: artwork.id },
        replace: true,
      });
    } catch (error) {
      if (error instanceof ContentPolicyError) {
        setIsBlocked(true);
        return;
      }
      dispatch(fetchUserProfile());
      notify.error(failureMessage(error));
    }
  };

  return {
    price,
    credits,
    isShortOfCredits,
    isSending: isPending,
    isBlocked,
    clearBlocked: () => setIsBlocked(false),
    order,
  };
}

const failureMessage = (error: unknown) => {
  if (error instanceof InsufficientCreditsError) {
    return 'You have insufficient credits.';
  }
  if (error instanceof DailyLimitError) {
    return "You've reached today's limit. Come back tomorrow to create more.";
  }
  return "We couldn't start your artwork. Please try again.";
};
