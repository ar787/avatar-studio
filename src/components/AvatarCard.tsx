import React, { type MouseEvent } from 'react';
import ButtonBase from '@mui/material/ButtonBase';
import { createLink } from '@tanstack/react-router';

import AvatarImage from '@/components/AvatarImage';
import type { CatalogueAvatar } from '@/content/avatars';

const CardLink = createLink(ButtonBase);

type AvatarCardProps = {
  avatar: CatalogueAvatar;
  onOpen?: (avatar: CatalogueAvatar) => void;
};

const opensNewTab = ({ metaKey, ctrlKey, shiftKey, altKey }: MouseEvent) =>
  metaKey || ctrlKey || shiftKey || altKey;

function AvatarCard({ avatar, onOpen }: Readonly<AvatarCardProps>) {
  const handleClick = (event: MouseEvent) => {
    if (!onOpen || opensNewTab(event)) return;
    event.preventDefault();
    onOpen(avatar);
  };

  return (
    <CardLink
      to="/avatars/$avatarSlug"
      params={{ avatarSlug: avatar.slug }}
      preload={onOpen ? false : undefined}
      onClick={handleClick}
      onContextMenu={(event) => event.preventDefault()}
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
      <AvatarImage src={avatar.imageUrl} alt={avatar.title} />
    </CardLink>
  );
}

export default React.memo(AvatarCard);
