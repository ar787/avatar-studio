import type { ReactNode } from 'react';
import Box from '@mui/material/Box';

import type { ArtworkMedia, SteamShowcase } from '@/types/artwork';
import ArtworkPicture from './ArtworkPicture';
import { PAIR_CLIP_PATH, SHOWCASES } from './showcases';

type ArtworkViewProps = {
  media: ArtworkMedia;
  alt: string;
  showcase?: SteamShowcase;
  borderRadius?: string;
  children?: ReactNode;
};

export default function ArtworkView({
  media,
  alt,
  showcase = 'artwork',
  borderRadius = '12px',
  children,
}: Readonly<ArtworkViewProps>) {
  const { width, height } = SHOWCASES[showcase];

  return (
    <Box
      sx={{
        position: 'relative',
        aspectRatio: `${width} / ${height}`,
        clipPath: showcase === 'artwork' ? PAIR_CLIP_PATH : undefined,
        borderRadius,
        overflow: 'hidden',
      }}
    >
      <ArtworkPicture media={media} alt={alt} />
      {children}
    </Box>
  );
}
