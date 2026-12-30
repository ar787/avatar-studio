/// <reference types="vite/client" />
/// <reference types="google-publisher-tag" />

interface ImportMetaEnv {
  readonly VITE_API_KEY: string;
  readonly VITE_AUTH_DOMAIN: string;
  readonly VITE_PROJECT_ID: string;
  readonly VITE_STORAGE_BUCKET: string;
  readonly VITE_MESSAGING_SENDER_ID: string;
  readonly VITE_APP_ID: string;
  readonly VITE_MEASUREMENT_ID?: string;
  readonly VITE_REVENUECAT_API_KEY?: string;
  readonly VITE_REWARDED_AD_UNIT?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}

interface Window {
  googlefc?: {
    callbackQueue?: { CONSENT_API_READY: () => void }[];
    readonly showRevocationMessage?: () => void;
  };
  readonly __tcfapi?: (
    command: 'addEventListener',
    version: number,
    listener: (data: { gdprApplies?: boolean }, success: boolean) => void,
  ) => void;
  readonly Paddle?: {
    readonly Checkout: { readonly close: () => void };
  };
}
