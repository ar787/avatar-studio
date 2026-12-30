import type { CreditPack } from '@/types/credits';

const API_KEY = import.meta.env.VITE_REVENUECAT_API_KEY;
const OFFERING_ID = 'credits';

const PACKS = [
  { id: 'credits_20', credits: 20 },
  { id: 'credits_60', credits: 60, label: 'Most popular' },
  { id: 'credits_150', credits: 150, label: 'Best value' },
];

export type Buyer = {
  id: string;
  email?: string;
};

export const isCreditStoreOpen = Boolean(API_KEY);

const openStore = async () => {
  const { Purchases } = await import('@revenuecat/purchases-js');

  if (Purchases.isConfigured()) return Purchases.getSharedInstance();

  return Purchases.configure({
    apiKey: API_KEY ?? '',
    appUserId: Purchases.generateRevenueCatAnonymousAppUserId(),
  });
};

export const getCreditPacks = async () => {
  const purchases = await openStore();
  const { all } = await purchases.getOfferings({
    offeringIdentifier: OFFERING_ID,
  });
  const storePackages = all[OFFERING_ID]?.packagesById ?? {};

  const packs = PACKS.flatMap((pack): CreditPack[] => {
    const storePackage = storePackages[pack.id];
    if (!storePackage) return [];
    const { formattedPrice, amountMicros, currency } =
      storePackage.product.price;
    return [
      {
        ...pack,
        price: formattedPrice,
        amount: amountMicros / 1_000_000,
        currency,
        storePackage,
      },
    ];
  });

  if (packs.length === 0) {
    throw new Error('The store has no credit packs');
  }
  return packs;
};

const leaveCheckout = () => {
  if (window.history.state?.checkoutOpen) {
    window.history.back();
  } else {
    window.Paddle?.Checkout.close();
  }
};

export const buyCreditPack = async (buyer: Buyer, pack: CreditPack) => {
  const { ErrorCode, PurchasesError } =
    await import('@revenuecat/purchases-js');
  const purchases = await openStore();
  await purchases.changeUser(`${buyer.id}:${crypto.randomUUID()}`);

  try {
    const { storeTransaction } = await purchases.purchase({
      rcPackage: pack.storePackage,
      customerEmail: buyer.email,
      skipSuccessPage: true,
    });
    return storeTransaction.storeTransactionId;
  } catch (error) {
    if (
      error instanceof PurchasesError &&
      error.errorCode === ErrorCode.UserCancelledError
    ) {
      return null;
    }
    throw error;
  } finally {
    leaveCheckout();
  }
};
