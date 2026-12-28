import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';
import { createLink, linkOptions } from '@tanstack/react-router';
import AccountBoxIcon from '@mui/icons-material/AccountBoxOutlined';
import PhotoLibraryIcon from '@mui/icons-material/PhotoLibraryOutlined';
import PhotoAlbumIcon from '@mui/icons-material/PhotoAlbumOutlined';
import InfoIcon from '@mui/icons-material/InfoOutlined';

import { useAppSelector } from '@/store/hooks';
import { selectAuthUser } from '@/store/auth/authSelectors';
import { ArtworksIcon } from '@ui/icons';

const TabAnchor = styled('a')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: 999,
  color: theme.palette.text.primary,
  fontWeight: 600,
  textDecoration: 'none',
  transition: theme.transitions.create(['background-color', 'color'], {
    duration: theme.transitions.duration.shorter,
  }),
  '&:hover': { backgroundColor: theme.palette.customAction.menuHover },
  '&:focus-visible': { outline: `2px solid ${theme.palette.primary.light}` },
  '&[data-status="active"]': {
    color: theme.palette.primary.light,
    backgroundColor: theme.palette.surface.fill,
  },
}));

const TabLink = createLink(TabAnchor);

type NavTabsProps = {
  placement: 'top' | 'bottom';
};

export default function NavTabs({ placement }: Readonly<NavTabsProps>) {
  const user = useAppSelector(selectAuthUser);
  const isBottom = placement === 'bottom';

  const tabs = [
    { label: 'Avatars', icon: AccountBoxIcon, link: linkOptions({ to: '/' }) },
    {
      label: 'Artworks',
      icon: ArtworksIcon,
      link: linkOptions({ to: '/artworks' }),
    },
    {
      label: 'Library',
      icon: PhotoLibraryIcon,
      link: linkOptions({
        to: '/avatar-generation',
        search: { userId: user?.uid },
      }),
    },
    {
      label: 'Albums',
      icon: PhotoAlbumIcon,
      link: linkOptions({ to: '/albums' }),
    },
    { label: 'About', icon: InfoIcon, link: linkOptions({ to: '/about' }) },
  ];

  return (
    <Box
      component="nav"
      aria-label="Main"
      sx={(theme) => ({
        display: 'flex',
        gap: 0.5,
        p: 0.5,
        borderRadius: 999,
        border: `1px solid ${theme.palette.surface.border}`,
        ...(isBottom && {
          position: 'fixed',
          zIndex: theme.zIndex.appBar,
          left: 16,
          right: 16,
          bottom: 'calc(12px + env(safe-area-inset-bottom))',
          maxWidth: 440,
          mx: 'auto',
          backgroundColor: theme.palette.surface.floating,
          backdropFilter: theme.materialBlur,
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.5)',
        }),
      })}
    >
      {tabs.map(({ label, icon: Icon, link }) => (
        <TabLink
          key={label}
          {...link}
          activeOptions={{ exact: link.to === '/', includeSearch: false }}
          sx={
            isBottom
              ? {
                  flex: 1,
                  flexDirection: 'column',
                  gap: '2px',
                  py: '6px',
                  fontSize: 11,
                }
              : { px: 2, py: '6px', fontSize: 15 }
          }
        >
          {isBottom && <Icon sx={{ fontSize: 24 }} />}
          {label}
        </TabLink>
      ))}
    </Box>
  );
}
