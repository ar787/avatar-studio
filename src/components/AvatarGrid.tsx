import type { ReactNode } from 'react';
import Box from '@mui/material/Box';

type AvatarGridProps = {
  children: ReactNode;
};

/** The grid for the avatars that the user made. */
export default function AvatarGrid({ children }: Readonly<AvatarGridProps>) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: 'repeat(2, minmax(0, 1fr))',
          sm: 'repeat(3, minmax(0, 1fr))',
          md: 'repeat(4, minmax(0, 1fr))',
        },
        gap: { xs: 1, md: 1.5 },
      }}
    >
      {children}
    </Box>
  );
}
