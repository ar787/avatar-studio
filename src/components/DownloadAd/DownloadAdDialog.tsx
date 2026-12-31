import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import PlayIcon from '@mui/icons-material/PlayCircleOutlined';

import DialogHeader from '@/components/DialogHeader';
import Button from '@ui/components/Button';
import Dialog from '@ui/components/Dialog';

type DownloadAdDialogProps = {
  open: boolean;
  isPlaying: boolean;
  onAnswer: (isAccepted: boolean) => void;
};

export default function DownloadAdDialog({
  open,
  isPlaying,
  onAnswer,
}: Readonly<DownloadAdDialogProps>) {
  const handleDecline = () => onAnswer(false);

  return (
    <Dialog
      open={open}
      onClose={handleDecline}
      disableEnforceFocus
      fullWidth
      maxWidth="xs"
      sx={{ visibility: isPlaying ? 'hidden' : 'visible' }}
    >
      <DialogHeader title="Watch an ad to download" onClose={handleDecline} />
      <DialogContent>
        <DialogContentText>
          Watch one short ad to the end. Then your download starts.
        </DialogContentText>
      </DialogContent>
      <DialogActions sx={{ '& > *': { flexGrow: { xs: 1, sm: 0 } } }}>
        <Button size="large" variant="outlined" onClick={handleDecline}>
          Not now
        </Button>
        <Button
          size="large"
          startIcon={<PlayIcon />}
          onClick={() => onAnswer(true)}
        >
          Watch ad
        </Button>
      </DialogActions>
    </Dialog>
  );
}
