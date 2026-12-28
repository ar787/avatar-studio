import { useCallback, useState } from 'react';
import Box from '@mui/material/Box';
import useMediaQuery from '@mui/material/useMediaQuery';

import type { ArtworkMedia } from '@/types/artwork';

type ArtworkPictureProps = {
  media: ArtworkMedia;
  alt: string;
};

const fill = {
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  objectFit: 'cover',
};

export default function ArtworkPicture({
  media,
  alt,
}: Readonly<ArtworkPictureProps>) {
  const [isVisible, setIsVisible] = useState(false);
  const reducesMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  const observeVisibility = useCallback((element: HTMLDivElement) => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.2 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <Box
      ref={observeVisibility}
      onContextMenu={(e) => e.preventDefault()}
      sx={{
        position: 'absolute',
        inset: 0,
        backgroundColor: 'surface.elevated',
      }}
    >
      <Box
        component="img"
        src={media.posterUrl}
        alt={alt}
        loading="lazy"
        decoding="async"
        draggable={false}
        sx={fill}
      />
      {isVisible && !reducesMotion && (
        <LoopingVideo key={media.previewUrl} url={media.previewUrl} />
      )}
    </Box>
  );
}

function LoopingVideo({ url }: Readonly<{ url: string }>) {
  const [isPlaying, setIsPlaying] = useState(false);

  const load = useCallback(
    (video: HTMLVideoElement) => {
      video.src = url;
      return () => {
        video.removeAttribute('src');
        video.load();
      };
    },
    [url],
  );

  return (
    <Box
      component="video"
      ref={load}
      autoPlay
      muted
      loop
      playsInline
      disablePictureInPicture
      aria-hidden
      tabIndex={-1}
      onPlaying={() => setIsPlaying(true)}
      sx={{ ...fill, opacity: isPlaying ? 1 : 0, pointerEvents: 'none' }}
    />
  );
}
