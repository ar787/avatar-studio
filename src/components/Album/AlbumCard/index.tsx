import { useState } from 'react';
import type { Album } from '@/types/album';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import PhotoAlbumIcon from '@mui/icons-material/PhotoAlbumOutlined';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import { createLink } from '@tanstack/react-router';
import GlassIconButton from '@ui/components/GlassIconButton';
import AlbumCardMenu from './AlbumCardMenu';
import AlbumRenameDialog from '../AlbumRenameDialog';

const CardAnchor = styled('a')(({ theme }) => ({
  display: 'block',
  padding: 8,
  borderRadius: 20,
  color: theme.palette.text.primary,
  backgroundColor: theme.palette.surface.background,
  textDecoration: 'none',
  transition: theme.transitions.create('background-color'),
  '&:hover': { backgroundColor: theme.palette.surface.elevated },
  '&:focus-visible': {
    outline: `2px solid ${theme.palette.primary.light}`,
    outlineOffset: 2,
  },
}));

const CardLink = createLink(CardAnchor);

type AlbumCardProps = {
  album: Album;
  onRename: (id: string, name: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
};

export default function AlbumCard({
  album,
  onRename,
  onDelete,
}: Readonly<AlbumCardProps>) {
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [renameOpen, setRenameOpen] = useState(false);

  const handleMenuOpen = (e: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(e.currentTarget);
  };

  const handleMenuClose = () => setAnchorEl(null);

  const handleRenameOpen = () => {
    setRenameOpen(true);
    handleMenuClose();
  };

  const handleDeleteClick = () => {
    handleMenuClose();
    onDelete(album.id);
  };

  return (
    <Box sx={{ position: 'relative' }}>
      <CardLink to="/albums/$albumId" params={{ albumId: album.id }}>
        <Box
          sx={{
            aspectRatio: '3 / 2',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '12px',
            backgroundColor: 'surface.elevated',
          }}
        >
          <PhotoAlbumIcon sx={{ fontSize: 44, color: 'primary.light' }} />
        </Box>
        <Box sx={{ px: 0.5, pt: 1.25, pb: 0.5 }}>
          <Typography variant="subtitle2" noWrap title={album.name}>
            {album.name}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {album.avatarCount} {album.avatarCount === 1 ? 'image' : 'images'}
          </Typography>
        </Box>
      </CardLink>

      <GlassIconButton
        size="small"
        aria-label={`Options for ${album.name}`}
        onClick={handleMenuOpen}
        sx={{ position: 'absolute', top: 16, right: 16 }}
      >
        <MoreHorizIcon fontSize="small" />
      </GlassIconButton>

      <AlbumCardMenu
        anchorEl={anchorEl}
        onClose={handleMenuClose}
        onRename={handleRenameOpen}
        onDelete={handleDeleteClick}
      />

      <AlbumRenameDialog
        open={renameOpen}
        initialName={album.name}
        onClose={() => setRenameOpen(false)}
        onConfirm={(name: string) => onRename(album.id, name)}
      />
    </Box>
  );
}
