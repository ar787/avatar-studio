import { createFileRoute, notFound } from '@tanstack/react-router';

import { AVATAR_SIZE } from '@/content/facts';
import { avatarImage, breadcrumbData, imageData } from '@/head/data';
import { pageHead } from '@/head/pageHead';
import AvatarPage from '@/pages/AvatarPage';
import LoadingPage from '@/pages/LoadingPage';

export const Route = createFileRoute('/_layout/avatars/$avatarSlug')({
  component: AvatarPage,
  pendingComponent: LoadingPage,
  loader: async ({ context, params }) => {
    const { findRelatedAvatars, loadAvatars } =
      await import('@/content/avatars');
    const avatars = await loadAvatars(context.queryClient);
    const avatar = avatars.find(({ slug }) => slug === params.avatarSlug);
    if (!avatar) throw notFound();
    return { avatar, related: findRelatedAvatars(avatars, avatar) };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const { title, slug, imageUrl } = loaderData.avatar;
    const path = `/avatars/${slug}`;
    const image = avatarImage(imageUrl, title);
    return pageHead({
      path,
      title: `${title}: free avatar`,
      description: `${title}. Download this free ${AVATAR_SIZE} × ${AVATAR_SIZE} avatar for Discord, Steam, Xbox, PlayStation or Twitch. No account needed.`,
      image,
      data: [
        imageData(image, title, path),
        breadcrumbData([
          ['Avatars', '/'],
          [title, path],
        ]),
      ],
    });
  },
});
