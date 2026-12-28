import { useState } from 'react';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';

import AIBadge from '@/components/AIBadge';
import AvatarImage from '@/components/AvatarImage';
import AvatarView from '@/components/AvatarView';
import { downloadAvatarFromLibrary } from '@/services/api/download.api';
import type { GeneratedAvatarType } from '@/types/avatar';

type CreationsRowProps = {
  avatars: GeneratedAvatarType[];
};

/** The avatars that the user made, in one row that scrolls. */
export default function CreationsRow({ avatars }: Readonly<CreationsRowProps>) {
  const [avatar, setAvatar] = useState(avatars[0]);
  const [open, setOpen] = useState(false);

  return (
    <Box component="section">
      <Typography variant="h3" component="h2" sx={{ mb: 1.25 }}>
        Your creations
      </Typography>
      <Box
        sx={{
          display: 'flex',
          gap: 1.25,
          // The row goes to the edge of the screen on a phone.
          mx: { xs: -2, sm: 0 },
          px: { xs: 2, sm: 0 },
          overflowX: 'auto',
          scrollbarWidth: 'none',
        }}
      >
        {avatars.map((item) => (
          <ButtonBase
            key={item.id}
            aria-label={`Open creation: ${item.prompt}`}
            onClick={() => {
              setAvatar(item);
              setOpen(true);
            }}
            sx={{
              position: 'relative',
              flexShrink: 0,
              width: { xs: 88, md: 104 },
              borderRadius: '14px',
              overflow: 'hidden',
              '&.Mui-focusVisible': { opacity: 0.75 },
            }}
          >
            <AvatarImage src={item.url} alt="" />
            <AIBadge />
          </ButtonBase>
        ))}
      </Box>

      <AvatarView
        open={open}
        title="Your avatar"
        imageUrl={avatar.url}
        name={avatar.name}
        prompt={avatar.prompt}
        isGenerated
        onClose={() => setOpen(false)}
        onDownload={() => downloadAvatarFromLibrary(avatar.name)}
      />
    </Box>
  );
}
