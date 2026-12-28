import { useState } from 'react';
import Box from '@mui/material/Box';
import type { SxProps, Theme } from '@mui/material/styles';

type AvatarImageProps = {
  src: string;
  alt: string;
  sx?: SxProps<Theme>;
};

/** A square picture. It is gray until the picture is loaded. */
export default function AvatarImage({
  src,
  alt,
  sx,
}: Readonly<AvatarImageProps>) {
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
        loading="lazy"
        decoding="async"
        draggable={false}
        onLoad={() => setLoadedSrc(src)}
        sx={{
          display: 'block',
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: loadedSrc === src ? 1 : 0,
          transition: 'opacity 0.25s ease-out',
          userSelect: 'none',
          WebkitTouchCallout: 'none',
        }}
      />
    </Box>
  );
}
