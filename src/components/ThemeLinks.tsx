import { forwardRef, type AnchorHTMLAttributes } from 'react';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import { createLink } from '@tanstack/react-router';

import { AVATAR_THEMES } from '@/content/avatarThemes';

type ThemeChipProps = Pick<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  'href' | 'onClick'
> & {
  label: string;
};

const ThemeChip = forwardRef<HTMLAnchorElement, ThemeChipProps>(
  (props, ref) => (
    <Chip
      ref={ref}
      component="a"
      clickable
      variant="outlined"
      sx={{
        flexShrink: 0,
        '&[data-status="active"]': { backgroundColor: 'primary.main' },
      }}
      {...props}
    />
  ),
);

const ThemeLink = createLink(ThemeChip);

export default function ThemeLinks() {
  return (
    <Box
      component="nav"
      aria-label="Themes"
      sx={{
        display: 'flex',
        flexWrap: { md: 'wrap' },
        gap: 1,
        mx: { xs: -2, sm: 0 },
        px: { xs: 2, sm: 0 },
        mb: 2,
        overflowX: 'auto',
        scrollbarWidth: 'none',
      }}
    >
      {AVATAR_THEMES.map(({ id, label }) => (
        <ThemeLink
          key={id}
          label={label}
          to="/themes/$themeId"
          params={{ themeId: id }}
        />
      ))}
    </Box>
  );
}
