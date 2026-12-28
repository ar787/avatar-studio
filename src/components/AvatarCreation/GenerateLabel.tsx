import Box from '@mui/material/Box';

type GenerateLabelProps = {
  text: string;
};

/** The text of a button that uses one credit. */
export default function GenerateLabel({ text }: Readonly<GenerateLabelProps>) {
  return (
    <span>
      {text}
      <Box
        component="span"
        sx={{ ml: 0.75, fontSize: 15, fontWeight: 400, opacity: 0.85 }}
      >
        · 1 credit
      </Box>
    </span>
  );
}
