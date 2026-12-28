import { useCallback, useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import AvatarCard from '@/components/AvatarCard';
import AvatarCreation from '@/components/AvatarCreation';
import AvatarView from '@/components/AvatarView';
import CreationsRow from '@/components/CreationsRow';
import LoadErrorState from '@/components/LoadErrorState';
import LoadingIndicator from '@/components/LoadingIndicator';
import { PageHeader } from '@/components/PageHeader';
import type { AvatarType } from '@/types/avatar';
import { useAvatars, useGeneratedAvatars } from '@/hooks/queries/avatars';
import { useAppSelector } from '@/store/hooks';
import { selectIsAuthenticated } from '@/store/auth/authSelectors';

export default function HomePage() {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const { generatedAvatars } = useGeneratedAvatars({
    enabled: isAuthenticated,
  });

  return (
    <>
      <PageHeader title="Avatars" />
      <Stack spacing={3.5}>
        <AvatarCreation />
        {generatedAvatars.length > 0 && (
          <CreationsRow avatars={generatedAvatars} />
        )}
        <Explore />
      </Stack>
    </>
  );
}

function Explore() {
  const { avatars, isLoading, error, refetch } = useAvatars();
  const [avatar, setAvatar] = useState<AvatarType>();
  const [open, setOpen] = useState(false);

  const handleClick = useCallback((avatar: AvatarType) => {
    setAvatar(avatar);
    setOpen(true);
  }, []);

  return (
    <section>
      <Typography variant="h3" component="h2" sx={{ mb: 1.25 }}>
        Explore
      </Typography>

      {isLoading && <LoadingIndicator />}

      {error && (
        <LoadErrorState title="Can't load avatars" onRetry={() => refetch()} />
      )}

      <Box
        sx={{
          display: 'grid',
          // The number of avatars divides by 3 and by 6, so the last row is full.
          gridTemplateColumns: {
            xs: 'repeat(3, minmax(0, 1fr))',
            md: 'repeat(6, minmax(0, 1fr))',
          },
          gap: { xs: 1, md: 1.5 },
        }}
      >
        {avatars.map((avatar, index) => (
          <AvatarCard
            key={avatar.name}
            avatar={avatar}
            name={`avatar-${index}`}
            onClick={handleClick}
          />
        ))}
      </Box>

      <AvatarView
        open={open}
        imageUrl={avatar?.imageUrl ?? ''}
        name={avatar?.name ?? ''}
        onClose={() => setOpen(false)}
      />
    </section>
  );
}
