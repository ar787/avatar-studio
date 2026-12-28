import Box from '@mui/material/Box';

import AIBadge from '@/components/AIBadge';
import {
  ExampleAvatarsContext,
  FRIEND_COUNT,
} from '@/components/AvatarPreview/exampleAvatars';
import { steamColors } from '@/components/AvatarPreview/pages/colors';
import {
  SteamBox,
  SteamProfileLayout,
} from '@/components/AvatarPreview/pages/SteamProfileLayout';
import ScaledPage from '@/components/AvatarPreview/ScaledPage';
import { useAvatars } from '@/hooks/queries/avatars';
import type { ArtworkMedia, SteamShowcase } from '@/types/artwork';
import ArtworkView from './ArtworkView';
import { SHOWCASES } from './showcases';

const PAGE_WIDTH = 976;
const PAGE_HEIGHT: Record<SteamShowcase, number> = {
  artwork: 1138,
  featuredArtwork: 1231,
};

type ArtworkProfilePageProps = {
  media: ArtworkMedia;
  name: string;
  showcase: SteamShowcase;
  avatarUrl: string;
  isGenerated: boolean;
};

export default function ArtworkProfilePage({
  media,
  name,
  showcase,
  avatarUrl,
  isGenerated,
}: Readonly<ArtworkProfilePageProps>) {
  const { avatars } = useAvatars();
  const { label, width, pieces } = SHOWCASES[showcase];

  const exampleAvatars = {
    own: avatarUrl,
    friends: avatars
      .map(({ imageUrl }) => imageUrl)
      .filter((url) => url !== avatarUrl)
      .slice(0, FRIEND_COUNT),
    borderRadius: '3%',
  };

  const artwork = (
    <Box sx={{ width }}>
      <ArtworkView media={media} alt="" showcase={showcase} borderRadius="0">
        {isGenerated && (
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              transform: 'scale(1.75)',
              transformOrigin: 'top left',
            }}
          >
            <AIBadge />
          </Box>
        )}
      </ArtworkView>
    </Box>
  );

  return (
    <ExampleAvatarsContext value={exampleAvatars}>
      <ScaledPage
        width={PAGE_WIDTH}
        height={PAGE_HEIGHT[showcase]}
        maxWidth={PAGE_WIDTH}
        label={`Example of a Steam profile with this artwork: ${name}`}
      >
        <SteamProfileLayout artworkCount={pieces.length}>
          {showcase === 'artwork' ? (
            <SteamBox title={label}>
              <Box sx={{ pt: '20px', pb: '22px', pl: '12px' }}>{artwork}</Box>
            </SteamBox>
          ) : (
            <Box
              sx={{
                py: '15px',
                pl: '11px',
                borderRadius: '3px',
                backgroundColor: steamColors.box,
              }}
            >
              {artwork}
            </Box>
          )}
        </SteamProfileLayout>
      </ScaledPage>
    </ExampleAvatarsContext>
  );
}
