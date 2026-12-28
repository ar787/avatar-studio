import Box from '@mui/material/Box';

import ArtworkCreation from '@/components/ArtworkCreation';
import { PageHeader } from '@/components/PageHeader';

export default function ArtworkCreationPage() {
  return (
    <Box sx={{ maxWidth: 720, mx: 'auto' }}>
      <PageHeader title="New artwork" backTo="/artworks" />
      <ArtworkCreation />
    </Box>
  );
}
