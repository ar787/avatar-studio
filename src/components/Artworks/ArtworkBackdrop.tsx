import Box from '@mui/material/Box';

type ArtworkBackdropProps = {
  posterUrl: string;
};

export default function ArtworkBackdrop({
  posterUrl,
}: Readonly<ArtworkBackdropProps>) {
  return (
    <Box
      aria-hidden
      sx={{
        position: 'absolute',
        zIndex: -1,
        top: 0,
        left: 0,
        right: 0,
        height: 760,
        overflow: 'hidden',
        maskImage: 'linear-gradient(#000 45%, transparent)',
        pointerEvents: 'none',
      }}
    >
      <Box
        component="img"
        src={posterUrl}
        alt=""
        sx={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          filter: 'blur(46px) saturate(1.3)',
          opacity: 0.45,
        }}
      />
    </Box>
  );
}
