import { useMutation } from '@tanstack/react-query';

import { useNotification } from '@/hooks/useNotification';
import { trackCheckoutStart, trackPurchase } from '@/services/analytics';
import { claimPurchase } from '@/services/api/purchase.api';
import { buyCreditPack } from '@/services/creditStore';
import { selectAuthUser } from '@/store/auth/authSelectors';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setProfile } from '@/store/user/userSlice';
import { fetchUserProfile } from '@/store/user/userThunks';
import type { CreditPack } from '@/types/credits';

const CLAIM_RETRIES = 5;

export function useBuyCredits() {
  const dispatch = useAppDispatch();
  const notify = useNotification();
  const user = useAppSelector(selectAuthUser);

  const claim = useMutation({
    mutationFn: claimPurchase,
    retry: CLAIM_RETRIES,
    retryDelay: (attempt) => (attempt + 1) * 1000,
  });

  const purchase = useMutation({
    mutationFn: async (pack: CreditPack) => {
      if (!user) return;

      trackCheckoutStart(pack);
      const transactionId = await buyCreditPack(
        { id: user.uid, email: user.email ?? undefined },
        pack,
      );
      if (!transactionId) return;
      trackPurchase(pack, transactionId);

      try {
        const credits = await claim.mutateAsync(transactionId);
        dispatch(setProfile({ credits }));
        notify.success(`You have ${pack.credits} more credits.`);
      } catch {
        dispatch(fetchUserProfile());
        notify.info(
          'Your payment is complete. Your credits will be here in a few minutes.',
        );
      }
    },
    onError: () => {
      dispatch(fetchUserProfile());
      notify.error(
        "The purchase didn't work. If you paid, your credits will be here in a few minutes.",
      );
    },
  });

  return { buy: purchase.mutate, isBuying: purchase.isPending };
}
