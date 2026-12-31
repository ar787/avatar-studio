import { createFileRoute } from '@tanstack/react-router';

import { pageHead } from '@/head/pageHead';
import ArtworkCreationPage from '@/pages/ArtworkCreationPage';
import { validateDraftSearch } from '@/utils/draftSearch';

export const Route = createFileRoute('/_layout/artworks/new')({
  component: ArtworkCreationPage,
  validateSearch: validateDraftSearch,
  head: () =>
    pageHead({
      path: '/artworks/new',
      title: 'Steam artwork maker with AI',
      description:
        'Describe a picture and how it moves. AI makes an animated artwork for your Steam profile, cut to the right sizes for the showcase.',
    }),
});
