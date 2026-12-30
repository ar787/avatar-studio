import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DownloadIcon from '@mui/icons-material/FileDownloadOutlined';

import {
  trackOwnAvatarDownload,
  trackReadyMadeAvatarDownload,
} from '@/services/analytics';
import { downloadPublicFile } from '@/services/api/download.api';
import AvatarPreview from '@/components/AvatarPreview';
import DialogHeader from '@/components/DialogHeader';
import Button from '@ui/components/Button';
import Dialog from '@ui/components/Dialog';
import { useFileDownload } from '@hooks/useFileDownload';
import { useNotification } from '@hooks/useNotification';

type AvatarViewProps = {
  imageUrl: string;
  name: string;
  title?: string;
  prompt?: string;
  isGenerated?: boolean;
  open: boolean;
  onClose: () => void;
  onDownload?: () => Promise<Blob>;
  onEdit?: () => void;
};

export default function AvatarView({
  open,
  onClose,
  imageUrl,
  name,
  title = 'Avatar',
  prompt,
  isGenerated = false,
  onDownload,
  onEdit,
}: Readonly<AvatarViewProps>) {
  const notify = useNotification();
  const { handleDownload, loading } = useFileDownload({
    imageUrl,
    onDownload: onDownload ?? (() => downloadPublicFile(imageUrl)),
    onSuccess: () =>
      isGenerated
        ? trackOwnAvatarDownload()
        : trackReadyMadeAvatarDownload(name),
    onError: () => {
      if (onDownload || !window.open(imageUrl, '_blank')) {
        notify.error('Download failed. Please try again later.');
      }
    },
  });

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogHeader title={title} onClose={onClose} />
      <DialogContent>
        <AvatarPreview
          imageUrl={imageUrl}
          alt={prompt ?? name}
          prompt={prompt}
          isGenerated={isGenerated}
        />
      </DialogContent>
      <DialogActions
        sx={(theme) => ({
          pt: 1.5,
          borderTop: `1px solid ${theme.palette.surface.border}`,
          '& > *': { flexGrow: { xs: 1, sm: 0 } },
        })}
      >
        {onEdit && (
          <Button
            onClick={onEdit}
            aria-label="Edit avatar"
            size="large"
            variant="outlined"
          >
            Edit
          </Button>
        )}
        <Button
          onClick={handleDownload}
          loading={loading}
          loadingPosition="start"
          startIcon={<DownloadIcon />}
          aria-label="Download avatar"
          size="large"
        >
          Download
        </Button>
      </DialogActions>
    </Dialog>
  );
}
