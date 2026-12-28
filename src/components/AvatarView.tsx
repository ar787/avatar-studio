import { logEvent } from 'firebase/analytics';
import Box from '@mui/material/Box';
import DialogContent from '@mui/material/DialogContent';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import DownloadIcon from '@mui/icons-material/FileDownloadOutlined';

import { getAvatarDownloadBlob } from '@/services/api/download.api';
import { analytics } from '@/services/firebase';
import AIBadge from '@/components/AIBadge';
import AvatarImage from '@/components/AvatarImage';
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
    onDownload: onDownload ?? (() => getAvatarDownloadBlob(name)),
    onSuccess: () => {
      logEvent(analytics, 'download_image', {
        image_name: name,
      });
    },
    onError: () => {
      notify.error('Download failed. Please try again later.');
    },
  });

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogHeader title={title} onClose={onClose} />
      <DialogContent>
        <Stack spacing={2}>
          <Box
            onContextMenu={(e) => e.preventDefault()}
            sx={{
              position: 'relative',
              borderRadius: '16px',
              overflow: 'hidden',
            }}
          >
            <AvatarImage src={imageUrl} alt={prompt ?? name} />
            {isGenerated && <AIBadge />}
          </Box>

          {prompt && <Typography variant="body2">“{prompt}”</Typography>}

          <Stack spacing={1}>
            <Button
              onClick={handleDownload}
              loading={loading}
              loadingPosition="start"
              startIcon={<DownloadIcon />}
              fullWidth
              aria-label="Download avatar"
              size="large"
            >
              Download
            </Button>
            {onEdit && (
              <Button
                onClick={onEdit}
                fullWidth
                aria-label="Edit avatar"
                size="large"
                variant="outlined"
              >
                Edit
              </Button>
            )}
          </Stack>
        </Stack>
      </DialogContent>
    </Dialog>
  );
}
