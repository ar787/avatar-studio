import MuiDialog from '@mui/material/Dialog';
import { styled } from '@mui/material/styles';
import { type DialogProps } from './Dialog';

export const StyledDialog = styled(MuiDialog)<DialogProps>(({ theme }) => ({
  '& .MuiBackdrop-root': { backgroundColor: 'rgba(0, 0, 0, 0.6)' },
  '& .MuiDialog-paper': {
    backgroundImage: 'none',
    backgroundColor: theme.palette.surface.background,
    border: `1px solid ${theme.palette.surface.border}`,
    borderRadius: 24,
  },
  // On a phone, a dialog is a sheet at the bottom of the screen, as in the app.
  [theme.breakpoints.down('sm')]: {
    '& .MuiDialog-container': { alignItems: 'flex-end' },
    '& .MuiDialog-paper': {
      width: '100%',
      maxWidth: '100%',
      margin: 0,
      borderRadius: '24px 24px 0 0',
      borderWidth: '1px 0 0',
      paddingBottom: 'env(safe-area-inset-bottom)',
    },
  },
}));
