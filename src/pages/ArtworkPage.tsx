import { useLoaderData } from '@tanstack/react-router';
import Stack from '@mui/material/Stack';

import ArtworkCards from '@/components/Artworks/ArtworkCards';
import ArtworkDetails from '@/components/Artworks/ArtworkDetails';
import { PageHeader } from '@/components/PageHeader';
import Section from '@/components/Section';
import Link from '@ui/components/Link';

export default function ArtworkPage() {
  const { artwork, description, related } = useLoaderData({
    from: '/_layout/artworks/$artworkId',
  });

  return (
    <>
      <PageHeader
        title={artwork.name}
        subtitle={description}
        backTo="/artworks"
      />
      <Stack spacing={4}>
        <div>
          <ArtworkDetails
            key={artwork.id}
            media={artwork}
            name={artwork.name}
            fileName={artwork.id}
          >
            <Link
              to="/guides/$guideSlug"
              params={{ guideSlug: 'steam-artwork' }}
            >
              Read the full guide for Steam artwork
            </Link>
          </ArtworkDetails>
        </div>
        <Section title="More artworks">
          <ArtworkCards artworks={related} />
        </Section>
      </Stack>
    </>
  );
}
