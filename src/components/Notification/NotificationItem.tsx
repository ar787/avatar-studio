import { useState, useMemo, type ReactNode } from 'react';
import {
  Snackbar,
  Alert,
  type AlertColor,
  type SnackbarProps,
  alpha,
} from '@mui/material';

type NotificationItemProps = {
  message: string;
  severity?: AlertColor;
  duration?: number;
  action?: ReactNode;
  anchorOrigin?: SnackbarProps['anchorOrigin'];
  onClose?: () => void;
};

export default function NotificationItem({
  message,
  severity = 'info',
  duration = 3000,
  action,
  anchorOrigin = { vertical: 'top', horizontal: 'center' },
  onClose = () => {},
}: Readonly<NotificationItemProps>) {
  const [open, setOpen] = useState(true);
  const slotProps = useMemo(
    () => ({ transition: { onExited: () => onClose() } }),
    [onClose],
  );

  const handleClose: SnackbarProps['onClose'] = (_, reason) => {
    if (reason === 'clickaway') return;
    setOpen(false);
  };

  return (
    <Snackbar
      open={open}
      autoHideDuration={duration}
      onClose={handleClose}
      anchorOrigin={anchorOrigin}
      slotProps={slotProps}
      // On a computer, the message is below the tabs of the header.
      sx={{ top: { md: 72 } }}
    >
      <Alert
        severity={severity}
        variant="standard"
        action={action}
        onClose={() => setOpen(false)}
        sx={(theme) => ({
          width: '100%',
          maxWidth: 480,
          alignItems: 'center',
          borderRadius: '14px',
          backgroundColor: 'surface.floating',
          backdropFilter: theme.materialBlur,
          boxShadow: '0 6px 20px rgba(0, 0, 0, 0.45)',
          color: 'text.primary',
          fontSize: 15,
          '& .MuiAlert-icon': {
            p: 0.75,
            borderRadius: '8px',
            backgroundColor: alpha(theme.palette[severity].main, 0.2),
          },
          '& .MuiAlert-action': { pt: 0, color: 'text.secondary' },
        })}
      >
        {message}
      </Alert>
    </Snackbar>
  );
}
