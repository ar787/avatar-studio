import { createFileRoute, redirect } from '@tanstack/react-router';
import SignUpPage from '@/pages/SignUpPage';
import { validateRedirectSearch } from '@/utils/redirectSearch';

export const Route = createFileRoute('/sign-up')({
  component: SignUpPage,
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
