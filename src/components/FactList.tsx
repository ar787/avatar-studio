import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

type FactListProps = {
  facts: [label: string, value: ReactNode][];
};

export default function FactList({ facts }: Readonly<FactListProps>) {
  return (
    <Box
      component="dl"
      sx={{
        m: 0,
        px: 2,
        py: 0.5,
        borderRadius: '20px',
        backgroundColor: 'surface.background',
      }}
    >
      {facts.map(([label, value]) => (
        <Box
          key={label}
          sx={{
            display: 'grid',
            gridTemplateColumns: 'minmax(96px, 1fr) 2fr',
            gap: 2,
            py: 1.25,
            '&:not(:last-child)': {
              borderBottom: '1px solid',
              borderColor: 'surface.border',
            },
          }}
        >
          <Typography component="dt" variant="body2" color="text.secondary">
            {label}
          </Typography>
          <Typography component="dd" variant="body2" sx={{ m: 0 }}>
            {value}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}
