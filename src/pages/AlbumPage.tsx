import { useState } from 'react';
import { useParams } from '@tanstack/react-router';
import DeleteIcon from '@mui/icons-material/DeleteOutlined';
import EditIcon from '@mui/icons-material/EditOutlined';
import PhotoAlbumIcon from '@mui/icons-material/PhotoAlbumOutlined';

import { downloadAvatarFromAlbum } from '@/services/api/download.api';
import AlbumRenameDialog from '@/components/Album/AlbumRenameDialog';
import AvatarGrid from '@/components/AvatarGrid';
import AvatarTile from '@/components/AvatarTile';
import EmptyState from '@/components/EmptyState';
import LoadErrorState from '@/components/LoadErrorState';
import LoadingIndicator from '@/components/LoadingIndicator';
import { PageHeader } from '@/components/PageHeader';
import GlassIconButton from '@ui/components/GlassIconButton';
import { useNotification } from '@/hooks';
import {
  useAlbum,
  useRenameAlbum,
  useDeleteAvatarFromAlbum,
} from '@/hooks/queries/albums';

export default function AlbumPage() {
  const { albumId } = useParams({ from: '/_layout/albums/$albumId' });
  const { album, isLoading, error, refetch } = useAlbum(albumId);
  const { rename } = useRenameAlbum();
  const { removeAvatar } = useDeleteAvatarFromAlbum(albumId);
  const [openRename, setOpenRename] = useState(false);
  const notify = useNotification();

  return (
    <>
      <PageHeader
        title={album?.albumMetadata.name ?? ''}
        backTo="/albums"
        action={
          album && (
            <GlassIconButton
              size="small"
              aria-label="Rename album"
              onClick={() => setOpenRename(true)}
            >
              <EditIcon fontSize="small" />
            </GlassIconButton>
          )
        }
      />

      {isLoading && <LoadingIndicator />}

      {error && (
        <LoadErrorState
          title="Can't load the album"
          onRetry={() => refetch()}
        />
      )}

      {album?.avatars.length === 0 && (
        <EmptyState
          icon={
            <PhotoAlbumIcon sx={{ fontSize: 44, color: 'text.secondary' }} />
          }
          title="This album is empty"
          description="Add avatars to it from your library."
        />
      )}

      <AvatarGrid>
        {album?.avatars.map((avatar) => (
          <AvatarTile
            key={avatar.id}
            avatarId={avatar.avatarId}
            albumId={albumId}
            src={avatar.url}
            name="avatar name"
            prompt={avatar.prompt}
            adjustments={avatar.adjustments}
            preset={avatar.preset}
            onDownload={() => downloadAvatarFromAlbum(albumId, avatar.id)}
            extraAction={
              <GlassIconButton
                size="small"
                aria-label="Delete avatar"
                onClick={() => removeAvatar(avatar.id)}
              >
                <DeleteIcon fontSize="small" />
              </GlassIconButton>
            }
          />
        ))}
      </AvatarGrid>

      <AlbumRenameDialog
        key={openRename ? 1 : 0}
        open={openRename}
        onClose={() => setOpenRename(false)}
        initialName={album?.albumMetadata.name ?? ''}
        onConfirm={async (name) => {
          await rename({ id: albumId, name });
          notify.success('Album renamed successfully!');
          setOpenRename(false);
        }}
      />
    </>
  );
}
