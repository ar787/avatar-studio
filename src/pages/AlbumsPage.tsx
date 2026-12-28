import Albums from '@/components/Album/Albums';
import AlbumCreation from '@/components/Album/AlbumCreation';
import AvatarGrid from '@/components/AvatarGrid';
import LoadErrorState from '@/components/LoadErrorState';
import LoadingIndicator from '@/components/LoadingIndicator';
import { PageHeader } from '@/components/PageHeader';
import { useNotification } from '@/hooks';
import {
  useAlbums,
  useCreateAlbum,
  useRenameAlbum,
  useDeleteAlbum,
} from '@/hooks/queries/albums';

function AlbumsPage() {
  const { albums, isLoading, error, refetch } = useAlbums();
  const { create } = useCreateAlbum();
  const { rename } = useRenameAlbum();
  const { remove } = useDeleteAlbum();
  const notify = useNotification();

  const handleOnCreate = async (value: string) => {
    try {
      await create(value);
    } catch (err) {
      notify.error(
        err instanceof Error ? err.message : 'Failed to create album',
      );
    }
  };

  const handleRename = async (id: string, name: string) => {
    try {
      await rename({ id, name });
    } catch (err) {
      notify.error(
        err instanceof Error ? err.message : 'Failed to rename album',
      );
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await remove(id);
    } catch (err) {
      notify.error(
        err instanceof Error ? err.message : 'Failed to delete album',
      );
    }
  };

  return (
    <>
      <PageHeader title="Albums" />

      {isLoading && <LoadingIndicator />}

      {error && (
        <LoadErrorState
          title="Can't load your albums"
          onRetry={() => refetch()}
        />
      )}

      {!isLoading && !error && (
        <AvatarGrid>
          <AlbumCreation onCreate={handleOnCreate} />
          <Albums
            albums={albums}
            onRename={handleRename}
            onDelete={handleDelete}
          />
        </AvatarGrid>
      )}
    </>
  );
}
export default AlbumsPage;
