import Box from '@mui/material/Box';

import AvatarCard from '@/components/AvatarCard';
import type { CatalogueAvatar } from '@/content/avatars';

type AvatarCardsProps = {
  avatars: CatalogueAvatar[];
  onOpen?: (avatar: CatalogueAvatar) => void;
};

export default function AvatarCards({
  avatars,
  onOpen,
}: Readonly<AvatarCardsProps>) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: 'repeat(3, minmax(0, 1fr))',
          md: 'repeat(6, minmax(0, 1fr))',
        },
        gap: { xs: 1, md: 1.5 },
      }}
    >
      {avatars.map((avatar) => (
        <AvatarCard key={avatar.name} avatar={avatar} onOpen={onOpen} />
      ))}
    </Box>
  );
}
