import { useNavigate } from '@tanstack/react-router';
import type { SxProps } from '@mui/material/styles';

import Button from '@ui/components/Button';
import { useNotification } from '@hooks/useNotification';
import { useAuth } from '@/hooks/useAuth';
import { GoogleIcon } from '@/ui/icons';

type GoogleSignInButtonProps = {
  title: string;
  redirect?: string;
};

const sx: SxProps = {
  backgroundColor: '#fff',
  color: '#1f1f1f',
  '&:hover': { backgroundColor: '#e8e8ed' },
};

export default function GoogleSignInButton({
  title,
  redirect = '/',
}: Readonly<GoogleSignInButtonProps>) {
  const navigate = useNavigate();
  const { signInWithGoogle } = useAuth();
  const notify = useNotification();

  async function onSignInByGoogle() {
    try {
      await signInWithGoogle();
      navigate({ href: redirect });
    } catch {
      notify.error('Something went wrong. Please try again later.');
    }
  }

  return (
    <Button
      startIcon={<GoogleIcon />}
      size="large"
      onClick={onSignInByGoogle}
      sx={sx}
    >
      {title}
    </Button>
  );
}
