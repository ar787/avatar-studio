import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

import { ThemeProvider } from '@ui/theme/ThemeProvider';
import { startRewardedAds } from '@/services/rewardedAds';
import { store } from '@/store';
import DownloadAdProvider from '@/components/DownloadAd';
import NotificationList from '@/components/Notification/NotificationList';
import App from './App';

import '@fontsource-variable/inter/index.css';
import './index.css';

startRewardedAds();

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 5 * 60 * 1000 } },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <ThemeProvider>
          <DownloadAdProvider>
            <App />
          </DownloadAdProvider>
          <NotificationList />
        </ThemeProvider>
      </Provider>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  </StrictMode>,
);
