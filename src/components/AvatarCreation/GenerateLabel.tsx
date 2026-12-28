import Box from '@mui/material/Box';

type GenerateLabelProps = {
  text: string;
  credits?: number;
};

export default function GenerateLabel({
  text,
  credits,
}: Readonly<GenerateLabelProps>) {
  return (
    <span>
      {text}
      {credits !== undefined && (
        <Box
          component="span"
          sx={{ ml: 0.75, fontSize: 15, fontWeight: 400, opacity: 0.85 }}
        >
          · {credits} {credits === 1 ? 'credit' : 'credits'}
        </Box>
      )}
    </span>
  );
}
