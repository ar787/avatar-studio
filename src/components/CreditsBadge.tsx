import Box from '@mui/material/Box';

import { SparkleIcon } from '@ui/icons';

type CreditsBadgeProps = {
  credits: number;
};

export default function CreditsBadge({ credits }: Readonly<CreditsBadgeProps>) {
  return (
    <Box
      role="img"
      aria-label={`${credits} credits`}
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 0.75,
        height: 36,
        px: 1.5,
        borderRadius: 999,
        border: '1px solid',
        borderColor: 'surface.border',
        backgroundColor: 'surface.fill',
        fontSize: 15,
        fontWeight: 600,
        fontVariantNumeric: 'tabular-nums',
      }}
    >
      <SparkleIcon sx={{ fontSize: 18, color: 'primary.light' }} />
      {credits}
    </Box>
  );
}
