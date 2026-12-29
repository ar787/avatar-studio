import Box from '@mui/material/Box';
import AddIcon from '@mui/icons-material/Add';
import { styled } from '@mui/material/styles';
import { createLink } from '@tanstack/react-router';

import { SparkleIcon } from '@ui/icons';

type CreditsBadgeProps = {
  credits: number;
};

const badge = {
  display: 'flex',
  alignItems: 'center',
  gap: 0.75,
  height: 36,
  px: 1.5,
  borderRadius: 999,
  border: '1px solid',
  borderColor: 'surface.border',
  backgroundColor: 'surface.fill',
  color: 'text.primary',
  fontSize: 15,
  fontWeight: 600,
  fontVariantNumeric: 'tabular-nums',
};

export default function CreditsBadge({ credits }: Readonly<CreditsBadgeProps>) {
  return (
    <Box role="img" aria-label={`${credits} credits`} sx={badge}>
      <SparkleIcon sx={{ fontSize: 18, color: 'primary.light' }} />
      {credits}
    </Box>
  );
}

const BadgeLink = createLink(
  styled('a')(({ theme }) => ({
    textDecoration: 'none',
    '&:hover': { backgroundColor: theme.palette.surface.fillHover },
    '&:focus-visible': { outline: `2px solid ${theme.palette.primary.light}` },
  })),
);

export function CreditsBadgeLink({ credits }: Readonly<CreditsBadgeProps>) {
  return (
    <BadgeLink
      to="/credits"
      aria-label={`${credits} credits. Get more credits`}
      sx={{ ...badge, pr: 1 }}
    >
      <SparkleIcon sx={{ fontSize: 18, color: 'primary.light' }} />
      {credits}
      <AddIcon
        sx={{
          fontSize: 18,
          color: 'primary.light',
          '@media (max-width: 359px)': { display: 'none' },
        }}
      />
    </BadgeLink>
  );
}
