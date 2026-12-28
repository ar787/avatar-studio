import { ListItem } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { useState } from 'react';
import Button from '@ui/components/Button';
import TextField from '@/ui/components/TextField';
import { useNotification } from '@/hooks';

type AlbumChooseNewAlbumProps = {
  onNewAlbum: (name: string) => Promise<void>;
  onOpen?: () => void;
};

export default function AlbumChooseNewAlbum({
  onNewAlbum,
  onOpen = () => {},
}: Readonly<AlbumChooseNewAlbumProps>) {
  const [isNewAlbum, setIsNewAlbum] = useState(false);
  const [albumName, setAlbumName] = useState('');
  const [loading, setLoading] = useState(false);
  const notify = useNotification();

  const handleSubmit = async () => {
    if (albumName.trim()) {
      setLoading(true);
      try {
        await onNewAlbum(albumName.trim());
      } catch {
        notify.error('Failed to create album. Please try again.');
      } finally {
        setLoading(false);
      }
    }
    setIsNewAlbum(false);
    setAlbumName('');
  };

  return (
    <ListItem disablePadding>
      {isNewAlbum ? (
        <TextField
          autoFocus
          fullWidth
          placeholder="Album name"
          value={albumName}
          disabled={loading}
          onChange={(e) => setAlbumName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !loading) {
              handleSubmit();
            }
            if (e.key === 'Escape') {
              setIsNewAlbum(false);
              setAlbumName('');
            }
          }}
          onBlur={handleSubmit}
        />
      ) : (
        <Button
          variant="outlined"
          size="large"
          fullWidth
          startIcon={<AddIcon />}
          onClick={() => {
            setIsNewAlbum(true);
            onOpen();
          }}
        >
          New album
        </Button>
      )}
    </ListItem>
  );
}
