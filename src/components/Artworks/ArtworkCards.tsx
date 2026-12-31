import Box from '@mui/material/Box';

import type { Artwork } from '@/types/artwork';
import ArtworkCard from './ArtworkCard';

type ArtworkCardsProps = {
  artworks: Artwork[];
};

export default function ArtworkCards({
  artworks,
}: Readonly<ArtworkCardsProps>) {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: 'repeat(2, minmax(0, 1fr))',
          sm: 'repeat(3, minmax(0, 1fr))',
          md: 'repeat(5, minmax(0, 1fr))',
        },
        columnGap: { xs: 1, md: 1.5 },
        rowGap: 1.5,
      }}
    >
      {artworks.map((artwork) => (
        <ArtworkCard key={artwork.id} artwork={artwork} />
      ))}
    </Box>
  );
}
