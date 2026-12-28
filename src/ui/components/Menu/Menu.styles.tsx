import { styled } from '@mui/material/styles';
import MUIMenu, { menuClasses } from '@mui/material/Menu';

export const StyledMenu = styled(MUIMenu)(({ theme }) => ({
  [`& .${menuClasses.paper}`]: {
    backgroundImage: 'none',
    backgroundColor: theme.palette.surface.floating,
    backdropFilter: theme.materialBlur,
    border: `1px solid ${theme.palette.surface.border}`,
    borderRadius: 18,
  },
  [`& .${menuClasses.list}`]: {
    padding: 6,
    '& .MuiMenuItem-root:hover': {
      backgroundColor: theme.palette.customAction.menuHover,
      transition: theme.transitions.create('background-color', {
        duration: theme.transitions.duration.short,
      }),
    },

    '& .MuiListItemIcon-root': {
      color: theme.palette.primary.light,
    },
  },
}));
