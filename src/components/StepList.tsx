import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

type StepListProps = {
  steps: string[];
};

export default function StepList({ steps }: Readonly<StepListProps>) {
  return (
    <Box
      component="ol"
      sx={{
        m: 0,
        px: 2.5,
        py: 0.5,
        listStyle: 'none',
        borderRadius: '20px',
        backgroundColor: 'surface.background',
      }}
    >
      {steps.map((step, index) => (
        <Box
          component="li"
          key={step}
          sx={{
            display: 'flex',
            gap: 2,
            py: 1.75,
            '&:not(:last-child)': {
              borderBottom: '1px solid',
              borderColor: 'surface.border',
            },
          }}
        >
          <Typography
            sx={{
              fontWeight: 600,
              fontVariantNumeric: 'tabular-nums',
              color: 'primary.light',
            }}
          >
            {index + 1}
          </Typography>
          <Typography>{step}</Typography>
        </Box>
      ))}
    </Box>
  );
}
