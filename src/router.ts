import { createRouter } from '@tanstack/react-router';
import ErrorPage from '@/pages/ErrorPage';
import { routeTree } from './routeTree.gen';

const router = createRouter({
  routeTree,
  defaultPreload: 'intent',
  scrollRestoration: true,
  defaultErrorComponent: ErrorPage,
  context: {
    auth: undefined!,
    notification: undefined!,
  },
});

// Register things for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
  interface HistoryState {
    prompt?: string;
    hasSignedOut?: boolean;
  }
  interface SearchSchema {
    userId?: string;
  }
}

export default router;
