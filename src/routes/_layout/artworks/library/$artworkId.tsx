import { createFileRoute, redirect } from '@tanstack/react-router';

import OwnArtworkPage from '@/pages/OwnArtworkPage';

export const Route = createFileRoute('/_layout/artworks/library/$artworkId')({
  component: OwnArtworkPage,
  beforeLoad: ({ context, location }) => {
    if (context.auth.isInitialLoading) {
      return;
    }

    if (!context.auth.isAuthenticated) {
      throw redirect({
        to: '/sign-in',
        search: {
          redirect: location.href,
        },
      });
    }
  },
});
