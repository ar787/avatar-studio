import { createFileRoute, notFound } from '@tanstack/react-router';

import { articleData, breadcrumbData } from '@/head/data';
import { pageHead } from '@/head/pageHead';
import GuidePage from '@/pages/GuidePage';
import LoadingPage from '@/pages/LoadingPage';

const PICTURE_COUNT = { avatars: 12, artworks: 10 };

export const Route = createFileRoute('/_layout/guides/$guideSlug')({
  component: GuidePage,
  pendingComponent: LoadingPage,
  loader: async ({ context, params }) => {
    const { GUIDES, GUIDES_CHECKED_ON } = await import('@/content/guides');
    const guide = GUIDES.find(({ slug }) => slug === params.guideSlug);
    if (!guide) throw notFound();

    const { pictures } = guide;
    if (pictures === 'artworks') {
      const { loadArtworks } = await import('@/content/artworks');
      const artworks = await loadArtworks(context.queryClient);
      return {
        guide,
        checkedOn: GUIDES_CHECKED_ON,
        avatars: [],
        artworks: artworks.slice(0, PICTURE_COUNT.artworks),
      };
    }

    const { loadAvatars } = await import('@/content/avatars');
    const avatars = await loadAvatars(context.queryClient);
    return {
      guide,
      checkedOn: GUIDES_CHECKED_ON,
      avatars: avatars
        .filter(({ themes }) => themes.includes(pictures))
        .slice(0, PICTURE_COUNT.avatars),
      artworks: [],
    };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { guide, checkedOn } = loaderData;
    const path = `/guides/${guide.slug}`;
    return pageHead({
      path,
      title: guide.title,
      description: guide.description,
      data: [
        articleData(guide.title, guide.description, path, checkedOn),
        breadcrumbData([
          ['Guides', '/guides'],
          [guide.name, path],
        ]),
      ],
    });
  },
});
