import type { ReactNode } from 'react';
import Box from '@mui/material/Box';

import { shimmer } from '@ui/theme/shimmer';
import { PAIR_CLIP_PATH, SHOWCASES } from './showcases';

type ArtworkPlaceholderProps = {
  isShimmering: boolean;
  borderRadius?: string;
  children: ReactNode;
};

const { width, height } = SHOWCASES.artwork;

export default function ArtworkPlaceholder({
  isShimmering,
  borderRadius = '12px',
  children,
}: Readonly<ArtworkPlaceholderProps>) {
  return (
    <Box
      sx={{
        aspectRatio: `${width} / ${height}`,
        clipPath: PAIR_CLIP_PATH,
        borderRadius,
        overflow: 'hidden',
        backgroundColor: 'surface.elevated',
        ...(isShimmering && shimmer),
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 0.75,
          width: '82.5%',
          height: '100%',
          boxSizing: 'border-box',
          p: 1,
          textAlign: 'center',
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
