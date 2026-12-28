import { styled } from '@mui/material/styles';
import MuiIconButton, {
  type IconButtonProps as MuiIconButtonProps,
} from '@mui/material/IconButton';

export type GlassIconButtonProps = MuiIconButtonProps;

/** A round button for the bars and the corners of a dialog or a picture. */
export const GlassIconButton = styled(MuiIconButton)(({ theme }) => ({
  color: theme.palette.text.primary,
  backgroundColor: theme.palette.surface.floating,
  backdropFilter: theme.materialBlur,
  border: `1px solid ${theme.palette.surface.border}`,
  '&:hover': { backgroundColor: theme.palette.surface.elevated },
}));
