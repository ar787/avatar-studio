import { createFileRoute } from '@tanstack/react-router';

import { pageHead } from '@/head/pageHead';
import { artworksQuery } from '@/hooks/queries/artworks';
import ArtworksPage from '@/pages/ArtworksPage';

export const Route = createFileRoute('/_layout/artworks/')({
  component: ArtworksPage,
  loader: ({ context }) => {
    context.queryClient.prefetchQuery(artworksQuery);
  },
  head: () =>
    pageHead({
      path: '/artworks',
      title: 'Free animated Steam artworks',
      description:
        'Free animated artworks for the Steam Artwork Showcase and Featured Artwork. See each one on a Steam profile and download files that fit.',
    }),
});
