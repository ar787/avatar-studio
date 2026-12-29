import { useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import CasinoIcon from '@mui/icons-material/CasinoOutlined';

import GetCreditsButton from '@/components/Credits/GetCreditsButton';
import { selectAvatarDraft } from '@/store/avatarDraft/avatarDraftSelectors';
import { changeAvatarDraft } from '@/store/avatarDraft/avatarDraftSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import type { AvatarDescription } from '@/types/avatar';
import Button from '@ui/components/Button';
import Chip from '@ui/components/Chip';
import DescriptionField from './DescriptionField';
import GenerateLabel from './GenerateLabel';
import { AVATAR_STYLES, SURPRISE_IDEAS } from './styles';

const PROMPT_MIN_LENGTH = 3;
const PROMPT_MAX_LENGTH = 500;

type CreateAvatarCardProps = {
  isGuest: boolean;
  isOutOfCredits: boolean;
  isGenerating: boolean;
  isBlocked: boolean;
  onPromptChange: () => void;
  onGenerate: (description: AvatarDescription) => void;
};

export default function CreateAvatarCard({
  isGuest,
  isOutOfCredits,
  isGenerating,
  isBlocked,
  onPromptChange,
  onGenerate,
}: Readonly<CreateAvatarCardProps>) {
  const dispatch = useAppDispatch();
  const { prompt, style } = useAppSelector(selectAvatarDraft);
  const [nextIdea, setNextIdea] = useState(0);

  const { length } = prompt.trim();
  const isValid = length >= PROMPT_MIN_LENGTH && length <= PROMPT_MAX_LENGTH;
  const canGenerate = isValid && !isGenerating && !isOutOfCredits;
  const isEnabled = isGuest || canGenerate;

  const handlePromptChange = (value: string) => {
    dispatch(changeAvatarDraft({ prompt: value }));
    onPromptChange();
  };

  const handleSurprise = () => {
    const idea = SURPRISE_IDEAS[nextIdea % SURPRISE_IDEAS.length];
    setNextIdea(nextIdea + 1);
    dispatch(changeAvatarDraft(idea));
    onPromptChange();
  };

  return (
    <Stack spacing={2}>
      <Box>
        <Typography
          variant="h3"
          component="h2"
          sx={{ display: 'flex', alignItems: 'center', gap: 1 }}
        >
          <AutoAwesomeIcon sx={{ fontSize: 22, color: 'primary.light' }} />
          Create your own
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          Describe it, pick a style, get an avatar in seconds.
        </Typography>
      </Box>

      <Box>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            mb: 0.5,
          }}
        >
          <Typography variant="caption" color="text.secondary">
            Describe your avatar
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
          label="Describe your avatar"
          placeholder="A werewolf in a red coat under a full moon, glowing yellow eyes, misty forest"
          value={prompt}
          maxLength={PROMPT_MAX_LENGTH}
          blockedMessage={
            isBlocked
              ? "We can't make that one. Avatars can't show real people, famous characters or graphic content."
              : undefined
          }
          onChange={handlePromptChange}
        />
      </Box>

      <Box>
        <Typography variant="caption" color="text.secondary">
          Style
        </Typography>
        <Box
          role="group"
          aria-label="Style"
          sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1 }}
        >
          {AVATAR_STYLES.map(({ value, label }) => (
            <Chip
              key={value}
              label={label}
              selected={value === style}
              onClick={() => dispatch(changeAvatarDraft({ style: value }))}
            />
          ))}
        </Box>
      </Box>

      <Button
        size="large"
        fullWidth
        disabled={!isEnabled}
        onClick={() => onGenerate({ prompt: prompt.trim(), style })}
      >
        {isGuest ? (
          'Sign in to generate'
        ) : (
          <GenerateLabel
            text={isGenerating ? 'Creating' : 'Generate'}
            credits={1}
          />
        )}
      </Button>

      {isOutOfCredits && (
        <Stack spacing={1.5}>
          <Typography variant="body2" color="text.secondary" textAlign="center">
            You've used all your credits.
          </Typography>
          <GetCreditsButton />
        </Stack>
      )}
    </Stack>
  );
}
