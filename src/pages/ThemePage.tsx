import { useLoaderData } from '@tanstack/react-router';

import AvatarCards from '@/components/AvatarCards';
import { PageHeader } from '@/components/PageHeader';
import ThemeLinks from '@/components/ThemeLinks';

export default function ThemePage() {
  const { theme, avatars } = useLoaderData({
    from: '/_layout/themes/$themeId',
  });

  return (
    <>
      <PageHeader
        title={theme.title}
        subtitle={`${theme.description} All ${avatars.length} are free to download.`}
        backTo="/"
      />
      <ThemeLinks />
      <AvatarCards avatars={avatars} />
    </>
  );
}
