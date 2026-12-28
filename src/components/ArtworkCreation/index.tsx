import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import AddIcon from '@mui/icons-material/Add';
import CasinoIcon from '@mui/icons-material/CasinoOutlined';

import DescriptionField from '@/components/AvatarCreation/DescriptionField';
import GenerateLabel from '@/components/AvatarCreation/GenerateLabel';
import { AVATAR_STYLES } from '@/components/AvatarCreation/styles';
import { useArtworkSettings } from '@/hooks/queries/artworks';
import { useGeneratedAvatars } from '@/hooks/queries/avatars';
import { selectArtworkDraft } from '@/store/artworkDraft/artworkDraftSelectors';
import { changeDraft } from '@/store/artworkDraft/artworkDraftSlice';
import {
  selectIsAuthenticated,
  selectIsInitialLoading,
} from '@/store/auth/authSelectors';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import type { GeneratedAvatarType } from '@/types/avatar';
import Button from '@ui/components/Button';
import Chip from '@ui/components/Chip';
import CharacterPicker from './CharacterPicker';
import CreditsNote from './CreditsNote';
import { addMotion, ARTWORK_IDEAS, AVATAR_SCENES, MOTIONS } from './ideas';
import { BLOCKED_MESSAGE, useArtworkOrder } from './useArtworkOrder';

const PROMPT_MIN_LENGTH = 3;
const DEFAULT_PROMPT_MAX_LENGTH = 300;

export default function ArtworkCreation() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const isInitialLoading = useAppSelector(selectIsInitialLoading);
  const draft = useAppSelector(selectArtworkDraft);
  const { settings } = useArtworkSettings();
  const { generatedAvatars } = useGeneratedAvatars({
    enabled: isAuthenticated,
  });
  const {
    price,
    credits,
    isShortOfCredits,
    isSending,
    isBlocked,
    clearBlocked,
    order,
  } = useArtworkOrder();
  const [nextIdea, setNextIdea] = useState(0);

  const { style } = draft;
  const avatarId =
    generatedAvatars.find(({ id }) => id === draft.avatarId)?.id ?? null;
  const prompt = draft.prompt.trim();
  const maxLength = settings?.promptMaxLength ?? DEFAULT_PROMPT_MAX_LENGTH;
  const isValid =
    prompt.length >= PROMPT_MIN_LENGTH && prompt.length <= maxLength;
  const isGuest = !isInitialLoading && !isAuthenticated;
  const canGenerate = isValid && !isSending && !isShortOfCredits;
  const promptTitle = avatarId ? "What's happening?" : 'Describe it';

  const handlePromptChange = (value: string) => {
    dispatch(changeDraft({ prompt: value }));
    clearBlocked();
  };

  const handleSurprise = () => {
    const ideas = avatarId
      ? AVATAR_SCENES.map((scene) => ({ prompt: scene, style }))
      : ARTWORK_IDEAS;
    dispatch(changeDraft(ideas[nextIdea % ideas.length]));
    setNextIdea(nextIdea + 1);
    clearBlocked();
  };

  const handleCharacterSelect = (avatar: GeneratedAvatarType | null) => {
    dispatch(
      changeDraft({
        avatarId: avatar?.id ?? null,
        style: avatar?.style ?? style,
      }),
    );
  };

  const handleGenerate = () => {
    if (isGuest) {
      navigate({ to: '/sign-in', search: { redirect: '/artworks/new' } });
      return;
    }
    order({ prompt, style, avatarId });
  };

  return (
    <Stack
      spacing={3}
      sx={{
        p: { xs: 2, sm: 2.5 },
        borderRadius: '20px',
        backgroundColor: 'surface.background',
      }}
    >
      {generatedAvatars.length > 0 && (
        <CharacterPicker
          avatars={generatedAvatars}
          selectedId={avatarId}
          onSelect={handleCharacterSelect}
        />
      )}

      <Box component="section">
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            mb: 1,
          }}
        >
          <Typography variant="h3" component="h2">
            {promptTitle}
          </Typography>
          <Button
            variant="text"
            size="small"
            startIcon={<CasinoIcon />}
            onClick={handleSurprise}
            sx={{ mr: -1.25, px: 1.25 }}
          >
            Surprise me
          </Button>
        </Box>
        <DescriptionField
          label={promptTitle}
          placeholder="A horned witch under a full moon. The mist moves slowly and her eyes glow."
          value={draft.prompt}
          maxLength={maxLength}
          blockedMessage={isBlocked ? BLOCKED_MESSAGE : undefined}
          onChange={handlePromptChange}
        />
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mt: 1.5, mb: 1 }}
        >
          Say what moves, or add one of these:
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          {MOTIONS.map(({ name, sentence }) => (
            <Button
              key={name}
              variant="outlined"
              size="small"
              startIcon={<AddIcon sx={{ color: 'primary.light' }} />}
              onClick={() =>
                handlePromptChange(addMotion(draft.prompt, sentence))
              }
            >
              {name}
            </Button>
          ))}
        </Box>
      </Box>

      <Box component="section">
        <Typography variant="h3" component="h2">
          Style
        </Typography>
        <Box
          role="group"
          aria-label="Style"
          sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1.25 }}
        >
          {AVATAR_STYLES.map(({ value, label }) => (
            <Chip
              key={value}
              label={label}
              selected={value === style}
              onClick={() => dispatch(changeDraft({ style: value }))}
            />
          ))}
        </Box>
      </Box>

      <Stack spacing={1.5}>
        <Button
          size="large"
          fullWidth
          loading={isSending}
          disabled={!isGuest && !canGenerate}
          onClick={handleGenerate}
        >
          {isGuest ? (
            'Sign in to generate'
          ) : (
            <GenerateLabel text="Generate" credits={price} />
          )}
        </Button>
        {isShortOfCredits && (
          <CreditsNote price={price ?? 0} credits={credits ?? 0} />
        )}
      </Stack>
    </Stack>
  );
}
