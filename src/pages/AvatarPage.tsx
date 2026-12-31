import { useState } from 'react';
import { useLoaderData, useNavigate } from '@tanstack/react-router';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import DownloadIcon from '@mui/icons-material/FileDownloadOutlined';

import AvatarCards from '@/components/AvatarCards';
import AvatarImage from '@/components/AvatarImage';
import AvatarView from '@/components/AvatarView';
import FactList from '@/components/FactList';
import GuideLinks from '@/components/GuideLinks';
import { PageHeader } from '@/components/PageHeader';
import Section from '@/components/Section';
import { AVATAR_THEMES } from '@/content/avatarThemes';
import { AVATAR_SIZE } from '@/content/facts';
import { trackReadyMadeAvatarDownload } from '@/services/analytics';
import { downloadPublicFile } from '@/services/api/download.api';
import { changeAvatarDraft } from '@/store/avatarDraft/avatarDraftSlice';
import { useAppDispatch } from '@/store/hooks';
import { useFileDownload } from '@hooks/useFileDownload';
import { useNotification } from '@hooks/useNotification';
import Button from '@ui/components/Button';
import Link from '@ui/components/Link';

export default function AvatarPage() {
  const { avatar, related } = useLoaderData({
    from: '/_layout/avatars/$avatarSlug',
  });
  const { imageUrl, name, title, themes } = avatar;
  const [previewOpen, setPreviewOpen] = useState(false);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const notify = useNotification();
  const { handleDownload, loading } = useFileDownload({
    imageUrl,
    onDownload: () => downloadPublicFile(imageUrl),
    onSuccess: () => trackReadyMadeAvatarDownload(name),
    onError: () => {
      if (!window.open(imageUrl, '_blank')) {
        notify.error('Download failed. Please try again later.');
      }
    },
  });

  const ownThemes = AVATAR_THEMES.filter(({ id }) => themes.includes(id));

  const handleCreate = () => {
    dispatch(changeAvatarDraft({ prompt: title }));
    navigate({ to: '/' });
  };

  return (
    <>
      <PageHeader title={title} backTo="/" />
      <Stack spacing={4}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: 'minmax(0, 1fr)',
              md: 'minmax(0, 440px) minmax(0, 1fr)',
            },
            gap: { xs: 2.5, md: 4 },
            alignItems: 'start',
          }}
        >
          <AvatarImage
            key={imageUrl}
            src={imageUrl}
            alt={title}
            isMain
            sx={{ borderRadius: '20px' }}
          />
          <Stack spacing={2.5}>
            <Typography color="text.secondary">
              A free avatar for your profile on Discord, Steam, Xbox,
              PlayStation, Twitch and other websites. You do not need an
              account.
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.25}>
              <Button
                size="large"
                onClick={handleDownload}
                loading={loading}
                loadingPosition="start"
                startIcon={<DownloadIcon />}
              >
                Download
              </Button>
              <Button
                size="large"
                variant="outlined"
                onClick={() => setPreviewOpen(true)}
              >
                Preview on a profile
              </Button>
            </Stack>
            <FactList
              facts={[
                ['Size', `${AVATAR_SIZE} × ${AVATAR_SIZE} pixels`],
                ['File type', 'JPEG'],
                ['Price', 'Free'],
                [
                  'Use',
                  <>
                    On your own profiles, not for sale.{' '}
                    <a href="/terms" style={{ color: 'inherit' }}>
                      Terms
                    </a>
                  </>,
                ],
                [
                  'Themes',
                  ownThemes.map(({ id, label }) => (
                    <Link
                      key={id}
                      to="/themes/$themeId"
                      params={{ themeId: id }}
                      sx={{ mr: 1.5 }}
                    >
                      {label}
                    </Link>
                  )),
                ],
              ]}
            />
            <Box>
              <Typography variant="body2" color="text.secondary">
                Do you want a different one? Change the description and let AI
                draw it.
              </Typography>
              <Button
                variant="text"
                size="small"
                onClick={handleCreate}
                sx={{ mt: 0.5, ml: -1.25, px: 1.25 }}
              >
                Create one like this
              </Button>
            </Box>
          </Stack>
        </Box>

        <Section
          title={
            ownThemes[0]
              ? `More ${ownThemes[0].title.toLowerCase()}`
              : 'More avatars'
          }
        >
          <AvatarCards avatars={related} />
        </Section>

        <Section title="How to use it">
          <GuideLinks />
        </Section>
      </Stack>

      <AvatarView
        open={previewOpen}
        title={title}
        imageUrl={imageUrl}
        name={name}
        onClose={() => setPreviewOpen(false)}
      />
    </>
  );
}
