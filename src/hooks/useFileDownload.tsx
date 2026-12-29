import { useState } from 'react';
import { generateUniqueFileName } from '@/utils/generateUniqueFileName';
import { saveBlob } from '@/utils/saveBlob';

type UseFileDownloadProps = {
  onDownload: () => Promise<Blob>;
  onSuccess: () => void;
  onError: () => void;
};

export function useFileDownload({
  onDownload,
  onSuccess,
  onError,
}: UseFileDownloadProps) {
  const [loading, setLoading] = useState(false);
  async function handleDownload(
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>,
  ) {
    try {
      e.stopPropagation();
      setLoading(true);
      const blob = await onDownload();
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
