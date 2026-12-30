import { dehydrate, hydrate, type QueryClient } from '@tanstack/react-query';
import {
  createBrowserHistory,
  createRouter,
  type ParsedLocation,
  type RouterHistory,
} from '@tanstack/react-router';
import ErrorPage from '@/pages/ErrorPage';
import NotFoundPage from '@/pages/NotFoundPage';
import { routeTree } from './routeTree.gen';

const createScrollRule = (history: RouterHistory) => {
  let isFirstView = true;
  let isNewPage = false;
  history.subscribe(({ action }) => {
    isNewPage = action.type === 'PUSH';
  });

  return ({ location }: { location: ParsedLocation }) => {
    if (isFirstView) {
      isFirstView = false;
      return window.scrollY === 0;
    }
    if (isNewPage && !location.hash) {
      window.scrollTo(0, 0);
      return false;
    }
    return true;
  };
};

export const createAppRouter = (
  queryClient: QueryClient,
  history: RouterHistory = createBrowserHistory(),
) =>
  createRouter({
    routeTree,
    history,
    defaultPreload: 'intent',
    defaultStaleTime: Infinity,
    scrollRestoration: createScrollRule(history),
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
