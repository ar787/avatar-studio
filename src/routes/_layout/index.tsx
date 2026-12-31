import { createFileRoute } from '@tanstack/react-router';

import { siteData } from '@/head/data';
import { pageHead } from '@/head/pageHead';
import { avatarsQuery } from '@/hooks/queries/avatars';
import { validateDraftSearch } from '@/utils/draftSearch';
import HomePage from '../../pages/HomePage';
import LoadingPage from '../../pages/LoadingPage';

const DESCRIPTION =
  'Create an avatar with AI from a short description, or download free ready-made avatars for Discord, Steam, Xbox, PlayStation and Twitch.';

export const Route = createFileRoute('/_layout/')({
  component: HomePage,
  pendingComponent: LoadingPage,
  validateSearch: validateDraftSearch,
  loader: ({ context }) => {
    context.queryClient.prefetchQuery(avatarsQuery);
  },
  head: () =>
    pageHead({
      path: '/',
      title: 'AI avatar maker and free avatars',
      description: DESCRIPTION,
      data: [siteData(DESCRIPTION)],
    }),
});
