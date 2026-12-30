import type { QueryClient } from '@tanstack/react-query';
import {
  HeadContent,
  Outlet,
  createRootRouteWithContext,
} from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';

import type { NotificationAPI } from '@/hooks/useNotification';
import type { UseAuthReturn } from '@/hooks';
import { SITE_NAME } from '@/head/pageHead';
import MainLayout from '@/layout/MainLayout';
import NotFoundPage from '@/pages/NotFoundPage';

type RouterContext = {
  auth: UseAuthReturn;
  notification: NotificationAPI;
  queryClient: QueryClient;
};

export const Route = createRootRouteWithContext<RouterContext>()({
  component: RootComponent,
  notFoundComponent: () => (
    <MainLayout>
      <NotFoundPage />
    </MainLayout>
  ),
  head: () => ({ meta: [{ title: SITE_NAME }] }),
});

function RootComponent() {
  return (
    <>
      <HeadContent />
      <Outlet />
      <TanStackRouterDevtools position="bottom-right" />
    </>
  );
}
