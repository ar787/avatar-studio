import { createFileRoute, Outlet } from '@tanstack/react-router';
import Box from '@mui/material/Box';

import Footer from '@/components/Footer';
import HeaderBar from '@/components/HeaderBar';
import NavTabs from '@/components/NavTabs';

export const Route = createFileRoute('/_layout')({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <>
      <HeaderBar />
      <Box
        component="main"
        sx={{
          maxWidth: 1168,
          mx: 'auto',
          px: { xs: 2, sm: 3 },
          pt: { xs: 1.5, md: 4 },
          pb: { xs: 4, md: 6 },
        }}
      >
        <Outlet />
      </Box>
      <Footer />
      <Box sx={{ display: { xs: 'block', md: 'none' } }}>
        <NavTabs placement="bottom" />
      </Box>
    </>
  );
}
