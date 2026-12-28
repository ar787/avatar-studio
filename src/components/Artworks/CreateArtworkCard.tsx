import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import AddIcon from '@mui/icons-material/Add';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import { useNavigate } from '@tanstack/react-router';

import GenerateLabel from '@/components/AvatarCreation/GenerateLabel';
import Button from '@ui/components/Button';

type CreateArtworkCardProps = {
  price?: number;
};

export default function CreateArtworkCard({
  price,
}: Readonly<CreateArtworkCardProps>) {
  const navigate = useNavigate();

  return (
    <Box
      component="section"
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 2,
        p: { xs: 2, sm: 2.5 },
        borderRadius: '20px',
        backgroundColor: 'surface.background',
      }}
    >
      <Box>
        <Typography
          variant="h3"
          component="h2"
          sx={{ display: 'flex', alignItems: 'center', gap: 1 }}
        >
          <AutoAwesomeIcon sx={{ fontSize: 22, color: 'primary.light' }} />
          Create your own
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          Describe a picture and how it moves. You can use one of your avatars.
        </Typography>
        <Button
          onClick={() => navigate({ to: '/artworks/new' })}
          sx={{ mt: 1.75 }}
        >
          <GenerateLabel text="Create" credits={price} />
        </Button>
      </Box>
      <EmptyArtwork />
    </Box>
  );
}

function EmptyArtwork() {
  const piece = {
    display: 'grid',
    placeItems: 'center',
    boxSizing: 'border-box',
    border: '1.5px dashed',
    borderColor: 'text.secondary',
  };

  return (
    <Box
      aria-hidden
      sx={{
        display: 'flex',
        flexShrink: 0,
        gap: '4px',
        height: 116,
        '@media (max-width: 359px)': { display: 'none' },
      }}
    >
      <Box sx={{ ...piece, width: 72, borderRadius: '9px 3px 3px 9px' }}>
        <AddIcon sx={{ color: 'primary.light' }} />
      </Box>
      <Box sx={{ ...piece, width: 15, borderRadius: '3px 7px 7px 3px' }} />
    </Box>
  );
}
