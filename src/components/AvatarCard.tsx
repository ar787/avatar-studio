import React from 'react';
import ButtonBase from '@mui/material/ButtonBase';

import AvatarImage from '@/components/AvatarImage';
import type { AvatarType } from '@/types/avatar';

type AvatarCardProps = {
  avatar: AvatarType;
  onClick: (name: AvatarType) => void;
  name: string;
};

function AvatarCard({ avatar, name, onClick }: Readonly<AvatarCardProps>) {
  return (
    <ButtonBase
      onClick={() => onClick(avatar)}
      onContextMenu={(e) => e.preventDefault()}
      aria-label={`Open avatar ${avatar.name}`}
      sx={(theme) => ({
        display: 'block',
        width: '100%',
        borderRadius: '12px',
        overflow: 'hidden',
        transition: 'transform 0.2s ease',
        '@media (hover: hover)': {
          '&:hover': { transform: 'scale(1.03)' },
        },
        '&.Mui-focusVisible': {
          outline: `2px solid ${theme.palette.primary.light}`,
          outlineOffset: 2,
        },
      })}
    >
      <AvatarImage src={avatar.imageUrl} alt={name} />
    </ButtonBase>
  );
}

export default React.memo(AvatarCard);
