import { createFileRoute } from '@tanstack/react-router';

import { pageHead } from '@/head/pageHead';
import GuidesPage from '@/pages/GuidesPage';

export const Route = createFileRoute('/_layout/guides/')({
  component: GuidesPage,
  head: () =>
    pageHead({
      path: '/guides',
      title: 'Avatar guides for Discord, Steam, Xbox, PlayStation and Twitch',
      description:
        'Short guides with the picture sizes, the file types and the steps to change your avatar on Discord, Steam, Xbox, PlayStation and Twitch.',
    }),
});
