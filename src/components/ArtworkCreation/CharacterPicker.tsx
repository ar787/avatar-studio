import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';
import AddIcon from '@mui/icons-material/Add';

import AvatarImage from '@/components/AvatarImage';
import type { GeneratedAvatarType } from '@/types/avatar';

type CharacterPickerProps = {
  avatars: GeneratedAvatarType[];
  selectedId: string | null;
  onSelect: (avatar: GeneratedAvatarType | null) => void;
};

export default function CharacterPicker({
  avatars,
  selectedId,
  onSelect,
}: Readonly<CharacterPickerProps>) {
  return (
    <Box component="section">
      <Typography variant="h3" component="h2">
        Who's in it?
      </Typography>
      <Box
        role="group"
        aria-label="Who's in it?"
        sx={{
          display: 'flex',
          gap: 1.25,
          mx: { xs: -2, sm: 0 },
          px: { xs: 2, sm: '3px' },
          py: 1.25,
          overflowX: 'auto',
          scrollbarWidth: { xs: 'none', md: 'thin' },
        }}
      >
        <CharacterButton
          label="New character"
          isSelected={selectedId === null}
          onClick={() => onSelect(null)}
        >
          <AddIcon sx={{ color: 'primary.light' }} />
          New
        </CharacterButton>
        {avatars.map((avatar) => (
          <CharacterButton
            key={avatar.id}
            label={`Use your avatar: ${avatar.prompt}`}
            isSelected={selectedId === avatar.id}
            onClick={() => onSelect(avatar)}
          >
            <AvatarImage src={avatar.url} alt="" />
          </CharacterButton>
        ))}
      </Box>
      <Typography variant="body2" color="text.secondary">
        {selectedId === null
          ? 'A new character, or one of your avatars.'
          : 'The same character, drawn into a new scene.'}
      </Typography>
    </Box>
  );
}

type CharacterButtonProps = {
  label: string;
  isSelected: boolean;
  onClick: () => void;
  children: ReactNode;
};

function CharacterButton({
  label,
  isSelected,
  onClick,
  children,
}: Readonly<CharacterButtonProps>) {
  return (
    <ButtonBase
      aria-label={label}
      aria-pressed={isSelected}
      onClick={onClick}
      sx={{
        flexShrink: 0,
        flexDirection: 'column',
        width: 80,
        height: 80,
        borderRadius: '16px',
        overflow: 'hidden',
        backgroundColor: 'surface.elevated',
        fontSize: 13,
        fontWeight: 600,
        outline: '3px solid',
        outlineColor: isSelected ? 'primary.main' : 'transparent',
        '&.Mui-focusVisible': { opacity: 0.75 },
      }}
    >
      {children}
    </ButtonBase>
  );
}
