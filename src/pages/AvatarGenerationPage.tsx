import { useNavigate } from '@tanstack/react-router';
import PhotoLibraryIcon from '@mui/icons-material/PhotoLibraryOutlined';

import { downloadAvatarFromLibrary } from '@/services/api/download.api';
import AddToAlbumButton from '@/components/Album/AddToAlbumButton';
import AvatarGrid from '@/components/AvatarGrid';
import AvatarTile from '@/components/AvatarTile';
import EmptyState from '@/components/EmptyState';
import LoadErrorState from '@/components/LoadErrorState';
import LoadingIndicator from '@/components/LoadingIndicator';
import { PageHeader } from '@/components/PageHeader';
import Button from '@ui/components/Button';
import { useGeneratedAvatars } from '@/hooks/queries/avatars';

export default function AvatarGenerationPage() {
  const { generatedAvatars, isLoading, error, refetch } = useGeneratedAvatars();
  const navigate = useNavigate();

  return (
    <>
      <PageHeader title="Library" />

      {isLoading && <LoadingIndicator />}

      {error && (
        <LoadErrorState
          title="Can't load your avatars"
          onRetry={() => refetch()}
        />
      )}

      {!isLoading && !error && generatedAvatars.length === 0 && (
        <EmptyState
          icon={
            <PhotoLibraryIcon sx={{ fontSize: 44, color: 'text.secondary' }} />
          }
          title="No avatars yet"
          description="The avatars that you create are shown here."
          action={
            <Button onClick={() => navigate({ to: '/' })}>
              Create an avatar
            </Button>
          }
        />
      )}

      <AvatarGrid>
        {generatedAvatars.map((avatar) => (
          <AvatarTile
            key={avatar.id}
            avatarId={avatar.id}
            src={avatar.url}
            name={avatar.name}
            prompt={avatar.prompt}
            adjustments={avatar.adjustments}
            preset={avatar.preset}
            onDownload={() => downloadAvatarFromLibrary(avatar.name)}
            extraAction={<AddToAlbumButton avatarId={avatar.id} />}
          />
        ))}
      </AvatarGrid>
    </>
  );
}
