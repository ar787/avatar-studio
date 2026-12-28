import { useState } from 'react';
import AddIcon from '@mui/icons-material/Add';

import AlbumChoose from './AlbumChoose';
import GlassIconButton from '@ui/components/GlassIconButton';

type AddToAlbumButtonProps = {
  avatarId: string;
};

export default function AddToAlbumButton({
  avatarId,
}: Readonly<AddToAlbumButtonProps>) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <GlassIconButton
        size="small"
        aria-label="Add to album"
        onClick={() => setOpen(true)}
      >
        <AddIcon fontSize="small" />
      </GlassIconButton>
      <AlbumChoose
        open={open}
        onClose={() => setOpen(false)}
        avatarId={avatarId}
      />
    </>
  );
}
