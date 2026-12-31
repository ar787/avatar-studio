import { logEvent } from 'firebase/analytics';

import { analytics } from '@/services/firebase';
import type { AvatarStyle } from '@/types/avatar';
import type { CreditPack } from '@/types/credits';

type SignInMethod = 'password' | 'google';
type DownloadAdResult = 'watched' | 'closed' | 'declined';

export const trackSignUp = (method: SignInMethod) =>
  logEvent(analytics, 'sign_up', { method });

export const trackSignIn = (method: SignInMethod) =>
  logEvent(analytics, 'login', { method });

export const trackAvatarCreation = (style: AvatarStyle) =>
  logEvent(analytics, 'create_avatar', { style });

export const trackArtworkCreation = (style: AvatarStyle) =>
  logEvent(analytics, 'create_artwork', { style });

export const trackReadyMadeAvatarDownload = (name: string) =>
  logEvent(analytics, 'download_image', {
    image_type: 'ready_made',
    image_name: name,
  });

export const trackOwnAvatarDownload = () =>
  logEvent(analytics, 'download_image', { image_type: 'own' });

export const trackArtworkDownload = (name: string) =>
  logEvent(analytics, 'download_artwork', { artwork_name: name });

export const trackDownloadAd = (result: DownloadAdResult) =>
  logEvent(analytics, 'download_ad', { result });

export const trackCreditsView = () => logEvent(analytics, 'view_credits');

export const trackCheckoutStart = (pack: CreditPack) =>
  logEvent(analytics, 'begin_checkout', orderOf(pack));

export const trackPurchase = (pack: CreditPack, transactionId: string) =>
  logEvent(analytics, 'purchase', {
    ...orderOf(pack),
    transaction_id: transactionId,
  });

const orderOf = ({ id, credits, amount, currency }: CreditPack) => ({
  currency,
  value: amount,
  items: [
    {
      item_id: id,
      item_name: `${credits} credits`,
      price: amount,
      quantity: 1,
    },
  ],
});
