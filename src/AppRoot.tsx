import { StrictMode } from 'react';
import { Provider } from 'react-redux';
import { QueryClientProvider, type QueryClient } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

import { ThemeProvider } from '@ui/theme/ThemeProvider';
import { store } from '@/store';
import DownloadAdProvider from '@/components/DownloadAd';
import NotificationList from '@/components/Notification/NotificationList';
import type { AppRouter } from '@/router';
import App from './App';

const initialState = store.getState();

type AppRootProps = {
  queryClient: QueryClient;
  router: AppRouter;
};

export default function AppRoot({
  queryClient,
  router,
}: Readonly<AppRootProps>) {
  return (
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <Provider store={store} serverState={initialState}>
          <ThemeProvider>
            <DownloadAdProvider>
              <App router={router} />
            </DownloadAdProvider>
            <NotificationList />
          </ThemeProvider>
        </Provider>
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </StrictMode>
  );
}
