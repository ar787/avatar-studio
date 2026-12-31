import { createFileRoute } from '@tanstack/react-router';

import { pageHead } from '@/head/pageHead';
import AboutPage from '@/pages/AboutPage';
import LoadingPage from '@/pages/LoadingPage';

export const Route = createFileRoute('/_layout/about')({
  component: AboutPage,
  pendingComponent: LoadingPage,
  head: () =>
    pageHead({
      path: '/about',
      title: 'About',
      description:
        'What MyProfileAvatar is, what is free, how credits work and who makes the website.',
    }),
});
