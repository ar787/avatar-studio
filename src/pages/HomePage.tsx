import { useCallback, useMemo, useState } from 'react';
import { useSearch } from '@tanstack/react-router';
import Stack from '@mui/material/Stack';

import AvatarCards from '@/components/AvatarCards';
import AvatarCreation from '@/components/AvatarCreation';
import AvatarView from '@/components/AvatarView';
import CreationsRow from '@/components/CreationsRow';
import GuideLinks from '@/components/GuideLinks';
import LoadErrorState from '@/components/LoadErrorState';
import LoadingIndicator from '@/components/LoadingIndicator';
import { PageHeader } from '@/components/PageHeader';
import Questions from '@/components/Questions';
import Section from '@/components/Section';
import ThemeLinks from '@/components/ThemeLinks';
import { describeAvatar, type CatalogueAvatar } from '@/content/avatars';
import { HOME_QUESTIONS } from '@/content/facts';
import { useAvatars, useGeneratedAvatars } from '@/hooks/queries/avatars';
import { useDraftFromLink } from '@/hooks/useDraftFromLink';
import { changeAvatarDraft } from '@/store/avatarDraft/avatarDraftSlice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectIsAuthenticated } from '@/store/auth/authSelectors';
import type { AvatarDescription } from '@/types/avatar';

export default function HomePage() {
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const { generatedAvatars } = useGeneratedAvatars({
    enabled: isAuthenticated,
  });
  useDraftFromLink(
    useSearch({ from: '/_layout/' }),
    useCallback(
      (draft: Partial<AvatarDescription>) => dispatch(changeAvatarDraft(draft)),
      [dispatch],
    ),
  );

  return (
    <>
      <PageHeader
        title="AI avatar maker and free avatars"
        subtitle="Describe a picture and let AI draw your avatar, or download a ready-made one for free."
      />
      <Stack spacing={3.5}>
        <AvatarCreation />
        {generatedAvatars.length > 0 && (
          <CreationsRow avatars={generatedAvatars} />
        )}
        <Explore />
        <Section title="Guides">
          <GuideLinks />
        </Section>
        <Questions questions={HOME_QUESTIONS} />
      </Stack>
    </>
  );
}

function Explore() {
  const { avatars, isLoading, error, refetch } = useAvatars();
  const [avatar, setAvatar] = useState<CatalogueAvatar>();
  const [open, setOpen] = useState(false);
  const catalogue = useMemo(() => avatars.map(describeAvatar), [avatars]);

  const handleOpen = useCallback((avatar: CatalogueAvatar) => {
    setAvatar(avatar);
    setOpen(true);
  }, []);

  return (
    <Section title="Explore">
      <ThemeLinks />

      {isLoading && <LoadingIndicator />}

      {error && avatars.length === 0 && (
        <LoadErrorState title="Can't load avatars" onRetry={() => refetch()} />
      )}

      <AvatarCards avatars={catalogue} onOpen={handleOpen} />

      <AvatarView
        open={open}
        title={avatar?.title}
        imageUrl={avatar?.imageUrl ?? ''}
        name={avatar?.name ?? ''}
        onClose={() => setOpen(false)}
      />
    </Section>
  );
}
