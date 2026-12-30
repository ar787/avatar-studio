import { createFileRoute, notFound } from '@tanstack/react-router';

import ArtworkGone from '@/components/Artworks/ArtworkGone';
import { breadcrumbData, imageData, posterImage } from '@/head/data';
import { pageHead } from '@/head/pageHead';
import ArtworkPage from '@/pages/ArtworkPage';
import LoadingPage from '@/pages/LoadingPage';

export const Route = createFileRoute('/_layout/artworks/$artworkId')({
  component: ArtworkPage,
  pendingComponent: LoadingPage,
  notFoundComponent: ArtworkGone,
  loader: async ({ context, params }) => {
    const { describeArtwork, findRelatedArtworks, loadArtworks } =
      await import('@/content/artworks');
    const artworks = await loadArtworks(context.queryClient);
    const artwork = artworks.find(({ id }) => id === params.artworkId);
    if (!artwork) throw notFound();
    return {
      artwork,
      description: describeArtwork(artwork),
      related: findRelatedArtworks(artworks, artwork),
    };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { artwork, description } = loaderData;
    const path = `/artworks/${artwork.id}`;
    const image = posterImage(artwork.posterUrl, description || artwork.name);
    return pageHead({
      path,
      title: `${artwork.name}: free animated Steam artwork`,
      description:
        `${description} Download it for free for your Steam Artwork Showcase or Featured Artwork.`.trim(),
      image,
      data: [
        imageData(image, artwork.name, path),
        breadcrumbData([
          ['Steam artworks', '/artworks'],
          [artwork.name, path],
        ]),
      ],
    });
  },
});
