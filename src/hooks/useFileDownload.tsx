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
      saveBlob(blob, generateUniqueFileName('avatar', 'png'));
    } catch {
      onError();
    } finally {
      setLoading(false);
    }
  }

  return { handleDownload, loading };
}
