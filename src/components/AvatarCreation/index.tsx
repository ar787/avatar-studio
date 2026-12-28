import { useEffect, useRef, useState } from 'react';
import Box from '@mui/material/Box';

import { usePendingAvatar, useSessionAvatars } from '@/hooks/queries/avatars';
import type { AvatarDescription } from '@/types/avatar';
import { useAppSelector } from '@/store/hooks';
import {
  selectIsAuthenticated,
  selectIsInitialLoading,
} from '@/store/auth/authSelectors';
import { selectUserProfile } from '@/store/user/userSelectors';

import CreateAvatarCard from './CreateAvatarCard';
import GenerationPanel from './GenerationPanel';
import SessionRow from './SessionRow';
import { useAvatarGeneration } from './hooks/useAvatarGeneration';

export default function AvatarCreation() {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const isInitialLoading = useAppSelector(selectIsInitialLoading);
  const profile = useAppSelector(selectUserProfile);
  const { isBlocked, clearBlocked, onGenerate } = useAvatarGeneration();
  const pending = usePendingAvatar();
  const avatars = useSessionAvatars();
  const [selectedUrl, setSelectedUrl] = useState<string>();
  const panelRef = useRef<HTMLDivElement>(null);

  const avatar =
    avatars.find(({ url }) => url === selectedUrl) ?? avatars.at(-1);
  const isGenerating = pending !== undefined;
  const isOutOfCredits = profile?.credits === 0;
  const showsPanel = isGenerating || avatar !== undefined;
  const showsSession = avatars.length > 1;

  const handleGenerate = (description: AvatarDescription) => {
    // The new avatar replaces the one that the user selected.
    setSelectedUrl(undefined);
    onGenerate(description);
  };

  // On a phone, the panel is below the form and can be out of view.
  useEffect(() => {
    if (!isGenerating) return;
    panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [isGenerating]);

  return (
    <Box
      component="section"
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: 'minmax(0, 1fr)',
          md: showsPanel ? 'minmax(0, 1fr) 360px' : 'minmax(0, 1fr)',
        },
        gridTemplateRows: { md: 'auto 1fr' },
        columnGap: 4,
        rowGap: showsPanel ? 3 : 0,
        alignItems: 'start',
        p: { xs: 2, sm: 2.5 },
        borderRadius: '20px',
        backgroundColor: 'surface.background',
      }}
    >
      <CreateAvatarCard
        isGuest={!isInitialLoading && !isAuthenticated}
        isOutOfCredits={isOutOfCredits}
        isGenerating={isGenerating}
        isBlocked={isBlocked}
        onPromptChange={clearBlocked}
        onGenerate={handleGenerate}
      />
      {showsPanel && (
        <Box
          ref={panelRef}
          sx={{
            gridColumn: { md: 2 },
            gridRow: { md: '1 / span 2' },
            scrollMarginBlock: '80px',
          }}
        >
          <GenerationPanel
            pending={pending}
            avatar={avatar}
            isOutOfCredits={isOutOfCredits}
            onTryAgain={handleGenerate}
          />
        </Box>
      )}
      {showsSession && (
        <SessionRow
          avatars={avatars}
          selectedUrl={isGenerating ? undefined : avatar?.url}
          onSelect={setSelectedUrl}
        />
      )}
    </Box>
  );
}
