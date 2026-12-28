import { useState, type ReactNode } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Typography from '@mui/material/Typography';

import { useAvatars, useGeneratedAvatars } from '@/hooks/queries/avatars';
import { useAppSelector } from '@/store/hooks';
import { selectIsAuthenticated } from '@/store/auth/authSelectors';
import type { ArtworkMedia, SteamShowcase } from '@/types/artwork';
import ArtworkBackdrop from './ArtworkBackdrop';
import ArtworkProfilePage from './ArtworkProfilePage';
import ProfileAvatarPicker from './ProfileAvatarPicker';
import SteamFiles from './SteamFiles';
import SteamInstructions from './SteamInstructions';
import { showcasePieces, SHOWCASES } from './showcases';

const MAX_AVATAR_COUNT = 12;

type ArtworkDetailsProps = {
  media: ArtworkMedia;
  name: string;
  fileName: string;
  avatarId?: string | null;
  isGenerated?: boolean;
  children?: ReactNode;
};

export default function ArtworkDetails({
  media,
  name,
  fileName,
  avatarId,
  isGenerated = false,
  children,
}: Readonly<ArtworkDetailsProps>) {
  const [showcase, setShowcase] = useState<SteamShowcase>('artwork');
  const [selectedUrl, setSelectedUrl] = useState<string>();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const { avatars } = useAvatars();
  const { generatedAvatars, isLoading } = useGeneratedAvatars({
    enabled: isAuthenticated,
  });

  const hasOwnAvatars = generatedAvatars.length > 0;
  const artworkAvatar = generatedAvatars.find(({ id }) => id === avatarId);
  const avatarUrls = hasOwnAvatars
    ? [...(artworkAvatar ? [artworkAvatar] : []), ...generatedAvatars].map(
        ({ url }) => url,
      )
    : avatars.map(({ imageUrl }) => imageUrl);
  const urls = isLoading
    ? []
    : [...new Set(avatarUrls)].slice(0, MAX_AVATAR_COUNT);
  const avatarUrl = selectedUrl ?? urls.at(0) ?? '';

  return (
    <>
      <ArtworkBackdrop posterUrl={media.posterUrl} />
      <Box
        sx={{
          display: 'grid',
          gridTemplateAreas: {
            xs: '"controls" "stage" "details"',
            md: '"stage controls" "stage details"',
          },
          gridTemplateColumns: {
            xs: 'minmax(0, 1fr)',
            md: 'minmax(0, 1fr) 360px',
          },
          gridTemplateRows: { md: 'auto 1fr' },
          columnGap: 4,
          rowGap: { xs: 1.5, md: 3 },
        }}
      >
        <Tabs
          value={showcase}
          onChange={(_, value) => setShowcase(value)}
          variant="fullWidth"
          aria-label="Showcase type"
          sx={{ gridArea: 'controls', '& .MuiTab-root': { px: 1 } }}
        >
          {Object.values(SHOWCASES).map(({ value, label }) => (
            <Tab key={value} value={value} label={label} />
          ))}
        </Tabs>

        <Box sx={{ gridArea: 'stage' }}>
          <ArtworkProfilePage
            media={media}
            name={name}
            showcase={showcase}
            avatarUrl={avatarUrl}
            isGenerated={isGenerated}
          />
          <Typography
            variant="caption"
            component="p"
            color="text.secondary"
            sx={{ mt: 1, textAlign: 'center', textWrap: 'balance' }}
          >
            Smaller than on Steam. Your own Steam background shows behind the
            art.
          </Typography>
        </Box>

        <Stack spacing={3} sx={{ gridArea: 'details', mt: { xs: 1.5, md: 0 } }}>
          {urls.length > 0 && (
            <ProfileAvatarPicker
              title={
                hasOwnAvatars
                  ? 'Try it with your avatars'
                  : 'Try it with an avatar'
              }
              urls={urls}
              selectedUrl={avatarUrl}
              onSelect={setSelectedUrl}
            />
          )}
          <SteamFiles
            key={showcase}
            pieces={showcasePieces(media.pieces, showcase)}
            fileName={fileName}
          />
          {children}
          <SteamInstructions steps={SHOWCASES[showcase].steps} />
          <Typography sx={{ fontSize: 11, color: 'text.secondary' }}>
            Steam is a trademark of Valve Corporation. MyProfileAvatar is not
            affiliated with or endorsed by Valve.
          </Typography>
        </Stack>
      </Box>
    </>
  );
}
