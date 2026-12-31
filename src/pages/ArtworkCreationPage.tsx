import { useCallback } from 'react';
import { useSearch } from '@tanstack/react-router';
import Box from '@mui/material/Box';

import ArtworkCreation from '@/components/ArtworkCreation';
import { PageHeader } from '@/components/PageHeader';
import { useDraftFromLink } from '@/hooks/useDraftFromLink';
import { changeDraft } from '@/store/artworkDraft/artworkDraftSlice';
import { useAppDispatch } from '@/store/hooks';
import type { AvatarDescription } from '@/types/avatar';

export default function ArtworkCreationPage() {
  const dispatch = useAppDispatch();
  useDraftFromLink(
    useSearch({ from: '/_layout/artworks/new' }),
    useCallback(
      (draft: Partial<AvatarDescription>) => dispatch(changeDraft(draft)),
      [dispatch],
    ),
  );

  return (
    <Box sx={{ maxWidth: 720, mx: 'auto' }}>
      <PageHeader
        title="Steam artwork maker"
        subtitle="Describe a picture and how it moves. AI makes an animated artwork for your Steam profile."
        backTo="/artworks"
      />
      <ArtworkCreation />
    </Box>
  );
}
