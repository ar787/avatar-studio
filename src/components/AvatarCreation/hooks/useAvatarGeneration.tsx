import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useNotification } from '@/hooks';
import type { AvatarDescription } from '@/types/avatar';
import { useAppSelector } from '@/store/hooks';
import { selectIsAuthenticated } from '@/store/auth/authSelectors';
import { useGenerateAvatar } from '@/hooks/queries/avatars';
import { ContentPolicyError } from '@/services/api/avatar.api';

export function useAvatarGeneration() {
  const [isBlocked, setIsBlocked] = useState(false);
  const navigate = useNavigate();
  const notify = useNotification();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const { generate } = useGenerateAvatar();

  async function onGenerate(description: AvatarDescription) {
    if (!isAuthenticated) {
      navigate({ to: '/sign-in', replace: true });
      return;
    }

    setIsBlocked(false);

    try {
      await generate(description);
      notify.success('Your avatar is ready.');
    } catch (error) {
      if (error instanceof ContentPolicyError) {
        setIsBlocked(true);
        return;
      }
      let message = 'Something went wrong. Please try again later.';
      if (error instanceof Error && error.message === 'Insufficient credits.') {
        message = 'You have insufficient credits.';
      }
      notify.error(message);
    }
  }

  return { isBlocked, clearBlocked: () => setIsBlocked(false), onGenerate };
}
