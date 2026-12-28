import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

type SteamInstructionsProps = {
  steps: string[];
};

export default function SteamInstructions({
  steps,
}: Readonly<SteamInstructionsProps>) {
  return (
    <Box component="section">
      <Typography variant="h3" component="h2">
        Then, on Steam
      </Typography>
      <Box
        component="ol"
        sx={{
          m: 0,
          mt: 1.25,
          px: 2,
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
              gap: 1.75,
              py: 1.5,
              fontSize: 15,
              lineHeight: 1.4,
              '&:not(:last-child)': {
                borderBottom: '1px solid',
                borderColor: 'surface.border',
              },
            }}
          >
            <Box
              component="span"
              sx={{
                fontWeight: 700,
                fontVariantNumeric: 'tabular-nums',
                color: 'primary.light',
              }}
            >
              {index + 1}
            </Box>
            {step}
          </Box>
        ))}
      </Box>
      <Box
        component="details"
        sx={{
          mt: 1.5,
          px: 2,
          fontSize: 15,
          lineHeight: 1.4,
          '& summary': { cursor: 'pointer' },
        }}
      >
        <summary>Does Steam cut off the height?</summary>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Steam can shorten tall art when you upload it. Some people edit the
          upload page in their browser to keep the full height. Steam doesn't
          support that, so we can't do it for you.
        </Typography>
      </Box>
    </Box>
  );
}
