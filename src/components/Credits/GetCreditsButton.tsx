import { useNavigate } from '@tanstack/react-router';

import { isCreditStoreOpen } from '@/services/creditStore';
import Button from '@ui/components/Button';

export default function GetCreditsButton() {
  const navigate = useNavigate();

  if (!isCreditStoreOpen) return null;

  return (
    <Button
      variant="outlined"
      onClick={() => navigate({ to: '/credits' })}
      sx={{ alignSelf: 'center' }}
    >
      Get more credits
    </Button>
  );
}
