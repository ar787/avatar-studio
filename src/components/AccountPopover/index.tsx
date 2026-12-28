import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';

import { type MenuProps } from '@ui/components/Menu';
import AccountCircle from '@mui/icons-material/PersonOutlined';
import GlassIconButton from '@ui/components/GlassIconButton';

import { useNotification } from '@hooks/useNotification';
import type { UserProfile } from '@/types/userProfile';

import { AccountMenu } from './AccountMenu';
import { useSignOut } from './hooks/useSignOut';
import { Avatar } from '@mui/material';

const slotProps: MenuProps['slotProps'] = {
  paper: { sx: { mt: 1 } },
  list: { sx: { maxWidth: 400, minWidth: 260 } },
};

type AccountPopoverProps = {
  profile: UserProfile | null;
  isAuthenticated: boolean;
  signOut: () => Promise<void>;
};

export default function AccountPopover({
  profile,
  isAuthenticated,
  signOut,
}: Readonly<AccountPopoverProps>) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const navigate = useNavigate();
  const notify = useNotification();

  const { loading, handleSignOut } = useSignOut({
    signOut,
    onSuccess: () => {
      handleClose();
    },
    onError: () => {
      notify.error('Something went wrong. Please try again later.');
    },
  });
  const handleSingIn = () => {
    navigate({ to: '/sign-in', replace: true });
  };

  const handleOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <GlassIconButton
        onClick={handleOpen}
        aria-label="Account"
        sx={{ width: 36, height: 36, p: 0 }}
      >
        {profile?.picture ? (
          <Avatar
            src={profile.picture}
            alt=""
            sx={{ width: '100%', height: '100%' }}
          />
        ) : (
          <AccountCircle sx={{ fontSize: 22 }} />
        )}
      </GlassIconButton>
      <AccountMenu
        anchorEl={anchorEl}
        isAuthenticated={isAuthenticated}
        profile={profile}
        slotProps={slotProps}
        isSignOut={loading}
        onSignIn={handleSingIn}
        onSignOut={handleSignOut}
        onClose={handleClose}
      />
    </>
  );
}
