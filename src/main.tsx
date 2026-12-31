import { createRoot, hydrateRoot } from 'react-dom/client';
import { hydrate } from '@tanstack/react-router/ssr/client';

import { startRewardedAds } from '@/services/rewardedAds';
import AppRoot from './AppRoot';
import { createQueryClient } from './queryClient';
import { createAppRouter } from './router';

import '@fontsource-variable/inter/index.css';
import './index.css';

startRewardedAds();

const queryClient = createQueryClient();
const router = createAppRouter(queryClient);

const root = document.getElementById('root')!;
const app = <AppRoot queryClient={queryClient} router={router} />;

if (window.$_TSR) {
  hydrate(router).then(() => hydrateRoot(root, app));
} else {
  createRoot(root).render(app);
}
