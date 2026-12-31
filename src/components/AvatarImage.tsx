import { useState } from 'react';
import { useHydrated } from '@tanstack/react-router';
import Box from '@mui/material/Box';
import type { SxProps, Theme } from '@mui/material/styles';

type AvatarImageProps = {
  src: string;
  alt: string;
  isMain?: boolean;
  sx?: SxProps<Theme>;
};

export default function AvatarImage({
  src,
  alt,
  isMain = false,
  sx,
}: Readonly<AvatarImageProps>) {
  const [fadesIn] = useState(useHydrated());
  const [loadedSrc, setLoadedSrc] = useState<string>();

  return (
    <Box
      sx={[
        {
          width: '100%',
          aspectRatio: '1',
          overflow: 'hidden',
          backgroundColor: 'surface.fill',
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      <Box
        component="img"
        src={src}
        alt={alt}
        loading={isMain ? 'eager' : 'lazy'}
        fetchPriority={isMain ? 'high' : undefined}
        decoding="async"
        draggable={false}
        onLoad={() => setLoadedSrc(src)}
        sx={{
          display: 'block',
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: !fadesIn || loadedSrc === src ? 1 : 0,
          transition: 'opacity 0.25s ease-out',
          userSelect: 'none',
          WebkitTouchCallout: 'none',
        }}
      />
    </Box>
  );
}
