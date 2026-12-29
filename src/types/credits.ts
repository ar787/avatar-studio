import type { Package } from '@revenuecat/purchases-js';

export type CreditPack = {
  id: string;
  credits: number;
  label?: string;
  price: string;
  storePackage: Package;
};
