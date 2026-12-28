import { createLink } from '@tanstack/react-router';
import { styled } from '@mui/material/styles';

const TileAnchor = styled('a')(({ theme }) => ({
  display: 'block',
  borderRadius: 12,
  color: 'inherit',
  textDecoration: 'none',
  transition: 'transform 0.2s ease',
  WebkitTouchCallout: 'none',
  '@media (hover: hover)': {
    '&:hover': { transform: 'scale(1.03)' },
  },
  '&:focus-visible': {
    outline: `2px solid ${theme.palette.primary.light}`,
    outlineOffset: 2,
  },
}));

export const TileLink = createLink(TileAnchor);
