import { createFileRoute, redirect } from '@tanstack/react-router';
import SignInPage from '@/pages/SignInPage';
import { validateRedirectSearch } from '@/utils/redirectSearch';

export const Route = createFileRoute('/sign-in')({
  component: SignInPage,
  validateSearch: validateRedirectSearch,
  beforeLoad: ({ context, search }) => {
    if (context.auth.isInitialLoading) {
      return;
    }

    if (context.auth.isAuthenticated) {
      throw redirect({ href: search.redirect ?? '/' });
    }
  },
});
