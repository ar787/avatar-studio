import { createFileRoute, notFound } from '@tanstack/react-router';

import { AVATAR_THEMES } from '@/content/avatarThemes';
import { avatarImage, breadcrumbData } from '@/head/data';
import { pageHead } from '@/head/pageHead';
import LoadingPage from '@/pages/LoadingPage';
import ThemePage from '@/pages/ThemePage';

export const Route = createFileRoute('/_layout/themes/$themeId')({
  component: ThemePage,
  pendingComponent: LoadingPage,
  loader: async ({ context, params }) => {
    const theme = AVATAR_THEMES.find(({ id }) => id === params.themeId);
    if (!theme) throw notFound();
    const { loadAvatars } = await import('@/content/avatars');
    const avatars = await loadAvatars(context.queryClient);
    return {
      theme,
      avatars: avatars.filter(({ themes }) => themes.includes(theme.id)),
    };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { theme, avatars } = loaderData;
    const path = `/themes/${theme.id}`;
    const [first] = avatars;
    return pageHead({
      path,
      title: `${avatars.length} free ${theme.title.toLowerCase()}`,
      description: `${theme.description} Free ${theme.title.toLowerCase()} to download for Discord, Steam, Xbox, PlayStation and Twitch.`,
      image: first && avatarImage(first.imageUrl, first.title),
      data: [
        breadcrumbData([
          ['Avatars', '/'],
          [theme.title, path],
        ]),
      ],
    });
  },
});
