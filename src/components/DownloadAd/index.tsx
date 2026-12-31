import { useCallback, useRef, useState, type ReactNode } from 'react';

import { DownloadAdContext } from '@hooks/useDownloadAd';
import { trackDownloadAd } from '@/services/analytics';
import { loadRewardedAd, type RewardedAd } from '@/services/rewardedAds';
import DownloadAdDialog from './DownloadAdDialog';

type Offer = {
  answer: (isAccepted: boolean) => void;
};

type DownloadAdProviderProps = {
  children: ReactNode;
};

export default function DownloadAdProvider({
  children,
}: Readonly<DownloadAdProviderProps>) {
  const [offer, setOffer] = useState<Offer>();
  const [isPlaying, setIsPlaying] = useState(false);
  const unlockedItems = useRef(new Set<string>());
  const declinedAd = useRef<RewardedAd>(null);
  const lastRequest = useRef<Promise<unknown>>(Promise.resolve());

  const offerAd = useCallback(async (item: string) => {
    if (unlockedItems.current.has(item)) return true;

    const ad = declinedAd.current ?? (await loadRewardedAd());
    if (!ad) return true;

    setIsPlaying(false);
    const isAccepted = await new Promise<boolean>((answer) =>
      setOffer({ answer }),
    );
    if (!isAccepted) {
      setOffer(undefined);
      declinedAd.current = ad;
      trackDownloadAd('declined');
      return false;
    }

    declinedAd.current = null;
    setIsPlaying(true);
    const isWatched = await ad.show();
    setOffer(undefined);
    trackDownloadAd(isWatched ? 'watched' : 'closed');
    if (isWatched) unlockedItems.current.add(item);
    return isWatched;
  }, []);

  const unlockDownload = useCallback(
    (item: string) => {
      const request = lastRequest.current.then(() => offerAd(item));
      lastRequest.current = request;
      return request;
    },
    [offerAd],
  );

  return (
    <DownloadAdContext value={unlockDownload}>
      {children}
      <DownloadAdDialog
        open={Boolean(offer)}
        isPlaying={isPlaying}
        onAnswer={(isAccepted) => offer?.answer(isAccepted)}
      />
    </DownloadAdContext>
  );
}
