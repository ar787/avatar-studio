import MuiTextField from '@mui/material/TextField';
import { styled } from '@mui/material/styles';

export const StyledTextField = styled(MuiTextField)(({ theme }) => ({
  // The label is above the field, not in its border.
  '& .MuiInputLabel-root': {
    position: 'static',
    transform: 'none',
    marginBottom: 6,
    fontSize: 13,
    color: theme.palette.text.secondary,
  },
  '& .MuiOutlinedInput-root': {
    backgroundColor: theme.palette.surface.elevated,
    borderRadius: 14,
    '& legend': { display: 'none' },
    '& fieldset': {
      top: 0,
      borderColor: theme.palette.surface.border,
      transition: theme.transitions.create(['border-color']),
    },
    '&:hover fieldset': {
      borderColor: theme.palette.surface.fillHover,
    },
    '&.Mui-focused fieldset': {
      borderColor: theme.palette.primary.main,
      borderWidth: 1,
    },
    '&.Mui-error fieldset': {
      borderColor: theme.palette.warning.main,
    },
    '&.Mui-disabled fieldset': {
      borderColor: theme.palette.surface.border,
    },
  },
  '& .MuiInputBase-input': {
    padding: '13px 14px',
    height: 'auto',
    '&::placeholder': { color: theme.palette.text.secondary, opacity: 1 },
  },
  '& .MuiInputBase-multiline': { padding: 0 },
  '& .MuiFormHelperText-root': {
    margin: '6px 2px 0',
    fontSize: 13,
    color: theme.palette.text.secondary,
  },
  '& .MuiFormHelperText-root.Mui-error': {
    color: theme.palette.warning.main,
  },
}));
