import { styled } from '@mui/material/styles';
import MuiIconButton, {
  type IconButtonProps as MuiIconButtonProps,
} from '@mui/material/IconButton';

export type GlassIconButtonProps = MuiIconButtonProps;

export const GlassIconButton = styled(MuiIconButton)(({ theme }) => ({
  color: theme.palette.text.primary,
  backgroundColor: theme.palette.surface.floating,
  backdropFilter: theme.materialBlur,
  border: `1px solid ${theme.palette.surface.border}`,
  '&:hover': { backgroundColor: theme.palette.surface.elevated },
}));
