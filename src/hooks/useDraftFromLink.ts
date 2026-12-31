import { useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';

import type { AvatarDescription } from '@/types/avatar';

export function useDraftFromLink(
  draft: Partial<AvatarDescription>,
  onDraft: (draft: Partial<AvatarDescription>) => void,
) {
  const navigate = useNavigate();

  useEffect(() => {
    if (Object.keys(draft).length === 0) return;
    onDraft(draft);
    navigate({ to: '.', search: {}, replace: true });
  }, [draft, onDraft, navigate]);
}
