import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import { Link } from '@tanstack/react-router';

import { useAppSelector } from '@/store/hooks';
import { useAuth } from '@/hooks/useAuth';
import { selectIsAuthenticated } from '@/store/auth/authSelectors';
import { selectUserProfile } from '@/store/user/userSelectors';
import CreditsBadge, { CreditsBadgeLink } from '@/components/CreditsBadge';
import AccountPopover from '@/components/AccountPopover';
import NavTabs from '@/components/NavTabs';
import { isCreditStoreOpen } from '@/services/creditStore';

const Credits = isCreditStoreOpen ? CreditsBadgeLink : CreditsBadge;

export default function HeaderBar() {
  const { logOut } = useAuth();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const profile = useAppSelector(selectUserProfile);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={(theme) => ({
        backgroundColor: 'surface.bar',
        backdropFilter: theme.materialBlur,
      })}
    >
      <Toolbar
        sx={{
          width: '100%',
          maxWidth: 1168,
          mx: 'auto',
          minHeight: '60px !important',
          px: { xs: 2, sm: 3 },
        }}
      >
        <Box sx={{ flex: 1, display: 'flex' }}>
          <Box
            component={Link}
            to="/"
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.25,
              color: 'text.primary',
              fontSize: 17,
              fontWeight: 700,
              letterSpacing: '-0.02em',
              textDecoration: 'none',
            }}
          >
            <img src="/app-icon.png" alt="" width={32} height={32} />
            MyProfileAvatar
          </Box>
        </Box>

        <Box sx={{ display: { xs: 'none', md: 'block' } }}>
          <NavTabs placement="top" />
        </Box>

        <Box
          sx={{
            flex: 1,
            display: 'flex',
            justifyContent: 'flex-end',
            alignItems: 'center',
            gap: 1,
          }}
        >
          {isAuthenticated && <Credits credits={profile?.credits ?? 0} />}
          <AccountPopover
            profile={profile}
            isAuthenticated={isAuthenticated}
            signOut={logOut}
          />
        </Box>
      </Toolbar>
    </AppBar>
  );
}
