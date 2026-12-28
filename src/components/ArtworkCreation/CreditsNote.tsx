import Typography from '@mui/material/Typography';

type CreditsNoteProps = {
  price: number;
  credits: number;
};

export default function CreditsNote({
  price,
  credits,
}: Readonly<CreditsNoteProps>) {
  return (
    <Typography variant="body2" color="text.secondary" textAlign="center">
      An artwork uses {price} credits. You have {credits}.
    </Typography>
  );
}
