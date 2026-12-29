import { createFileRoute, redirect } from '@tanstack/react-router';
import CreditsPage from '@/pages/CreditsPage';
import { isCreditStoreOpen } from '@/services/creditStore';

export const Route = createFileRoute('/_layout/credits')({
  component: CreditsPage,
  beforeLoad: () => {
    if (!isCreditStoreOpen) {
      throw redirect({ to: '/' });
    }
  },
});
