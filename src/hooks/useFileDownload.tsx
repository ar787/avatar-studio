import { useState } from 'react';
import { useDownloadAd } from '@hooks/useDownloadAd';
import { generateUniqueFileName } from '@/utils/generateUniqueFileName';
import { saveBlob } from '@/utils/saveBlob';

type UseFileDownloadProps = {
  imageUrl: string;
  onDownload: () => Promise<Blob>;
  onSuccess: () => void;
  onError: () => void;
};

export function useFileDownload({
  imageUrl,
  onDownload,
  onSuccess,
  onError,
}: UseFileDownloadProps) {
  const [loading, setLoading] = useState(false);
  const unlockDownload = useDownloadAd();
  async function handleDownload(
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>,
  ) {
    try {
      e.stopPropagation();
      setLoading(true);
      const blob = await onDownload();
      if (!(await unlockDownload(imageUrl))) return;
      onSuccess();
      const extension = blob.type === 'image/jpeg' ? 'jpeg' : 'png';
      saveBlob(blob, generateUniqueFileName('avatar', extension));
    } catch {
      onError();
    } finally {
      setLoading(false);
    }
  }

  return { handleDownload, loading };
}
