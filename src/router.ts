import { dehydrate, hydrate, type QueryClient } from '@tanstack/react-query';
import { createRouter } from '@tanstack/react-router';
import ErrorPage from '@/pages/ErrorPage';
import NotFoundPage from '@/pages/NotFoundPage';
import { routeTree } from './routeTree.gen';

const createScrollRule = () => {
  let isFirstView = true;
  return () => {
    const hasVisitorScrolled = isFirstView && window.scrollY > 0;
    isFirstView = false;
    return !hasVisitorScrolled;
  };
};

export const createAppRouter = (queryClient: QueryClient) =>
  createRouter({
    routeTree,
    defaultPreload: 'intent',
    defaultStaleTime: Infinity,
    scrollRestoration: createScrollRule(),
    defaultErrorComponent: ErrorPage,
    defaultNotFoundComponent: NotFoundPage,
    context: {
      auth: undefined!,
      notification: undefined!,
      queryClient,
    },
    dehydrate: () => ({ queries: JSON.stringify(dehydrate(queryClient)) }),
    hydrate: ({ queries }) => hydrate(queryClient, JSON.parse(queries)),
  });

export type AppRouter = ReturnType<typeof createAppRouter>;

// Register things for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: AppRouter;
  }
  interface HistoryState {
    prompt?: string;
    hasSignedOut?: boolean;
  }
  interface SearchSchema {
    userId?: string;
  }
}
