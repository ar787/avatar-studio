import { useState } from 'react';
import { useNavigate, useRouter } from '@tanstack/react-router';

type UseSignOutProps = {
  signOut: () => Promise<void>;
  onSuccess?: () => void;
  onError?: () => void;
};
export const useSignOut = ({
  signOut,
  onSuccess = () => {},
  onError = () => {},
}: UseSignOutProps) => {
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const router = useRouter();

  const handleSignOut = async () => {
    try {
      setLoading(true);
      await signOut();
      navigate({
        to: '/sign-in',
        replace: true,
        state: { hasSignedOut: true },
      });
      router.update({
        context: {
          ...router.options.context,
          auth: undefined!,
          notification: undefined!,
        },
      });
      onSuccess();
    } catch {
      onError();
    } finally {
      setLoading(false);
    }
  };

  return {
    handleSignOut,
    loading,
  };
};
