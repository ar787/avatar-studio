import { createContext, useContext } from 'react';

type UnlockDownload = (item: string) => Promise<boolean>;

export const DownloadAdContext = createContext<UnlockDownload>(
  async () => true,
);

export const useDownloadAd = () => useContext(DownloadAdContext);
