import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import GetCreditsButton from '@/components/Credits/GetCreditsButton';

type CreditsNoteProps = {
  price: number;
  credits: number;
};

export default function CreditsNote({
  price,
  credits,
}: Readonly<CreditsNoteProps>) {
  return (
    <Stack spacing={1.5}>
      <Typography variant="body2" color="text.secondary" textAlign="center">
        An artwork uses {price} credits. You have {credits}.
      </Typography>
      <GetCreditsButton />
    </Stack>
  );
}
