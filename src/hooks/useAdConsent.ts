import { useEffect, useState } from 'react';

export function useAdConsent() {
  const [needsConsent, setNeedsConsent] = useState(false);

  useEffect(() => {
    window.googlefc = window.googlefc ?? {};
    window.googlefc.callbackQueue = window.googlefc.callbackQueue ?? [];
    window.googlefc.callbackQueue.push({
      CONSENT_API_READY: () =>
        window.__tcfapi?.('addEventListener', 2.2, (data, success) =>
          setNeedsConsent(success && Boolean(data.gdprApplies)),
        ),
    });
  }, []);

  const changeConsent = () => window.googlefc?.showRevocationMessage?.();

  return { needsConsent, changeConsent };
}
