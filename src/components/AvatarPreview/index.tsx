import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Typography from '@mui/material/Typography';

import AIBadge from '@/components/AIBadge';
import AvatarImage from '@/components/AvatarImage';
import { useAvatars } from '@/hooks/queries/avatars';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  selectPreviewPlatform,
  selectPreviewSurface,
} from '@/store/avatarPreview/avatarPreviewSelectors';
import {
  selectPlatform,
  selectSurface,
} from '@/store/avatarPreview/avatarPreviewSlice';
import Chip from '@ui/components/Chip';
import { ExampleAvatarsContext, FRIEND_COUNT } from './exampleAvatars';
import { PLATFORMS } from './platforms';
import ScaledPage from './ScaledPage';
import SmallSizes from './SmallSizes';

type AvatarPreviewProps = {
  imageUrl: string;
  alt: string;
  prompt?: string;
  isGenerated: boolean;
};

export default function AvatarPreview({
  imageUrl,
  alt,
  prompt,
  isGenerated,
}: Readonly<AvatarPreviewProps>) {
  const dispatch = useAppDispatch();
  const selectedPlatform = useAppSelector(selectPreviewPlatform);
  const selectedSurface = useAppSelector(selectPreviewSurface);
  const { avatars } = useAvatars();

  const { label, borderRadius, smallSizes, pages } =
    PLATFORMS.find(({ value }) => value === selectedPlatform) ?? PLATFORMS[0];
  const page =
    pages.find(({ surface }) => surface === selectedSurface) ?? pages.at(0);

  const exampleAvatars = {
    own: imageUrl,
    friends: avatars
      .map((avatar) => avatar.imageUrl)
      .filter((url) => url !== imageUrl)
      .slice(0, FRIEND_COUNT),
    borderRadius,
  };

  return (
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
        columnGap: 3,
        rowGap: { xs: 1.5, md: 2.5 },
      }}
    >
      <Stack spacing={{ xs: 1.5, md: 2 }} sx={{ gridArea: 'controls' }}>
        <Box>
          <Typography variant="caption" color="text.secondary">
            Where will you use it?
          </Typography>
          <Box
            role="group"
            aria-label="Where will you use it?"
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 0.75,
              mt: 1,
              '& .MuiChip-root': { fontSize: 14 },
              '& .MuiChip-label': { px: '11px' },
            }}
          >
            {PLATFORMS.map(({ value, label }) => (
              <Chip
                key={value}
                label={label}
                selected={value === selectedPlatform}
                onClick={() => dispatch(selectPlatform(value))}
              />
            ))}
          </Box>
        </Box>
        {page && (
          <Tabs
            value={page.surface}
            onChange={(_, surface) => dispatch(selectSurface(surface))}
            variant="fullWidth"
            aria-label="Preview"
          >
            {pages.map(({ surface, label }) => (
              <Tab key={surface} value={surface} label={label} />
            ))}
          </Tabs>
        )}
      </Stack>

      <Box sx={{ gridArea: 'stage' }}>
        <Box
          onContextMenu={(e) => e.preventDefault()}
          sx={{
            display: 'grid',
            placeItems: 'center',
            minHeight: { md: 532 },
            boxSizing: 'border-box',
            p: { md: 1.5 },
            borderRadius: '16px',
            backgroundColor: { md: 'background.default' },
          }}
        >
          {page ? (
            <ExampleAvatarsContext value={exampleAvatars}>
              <ScaledPage
                width={page.device.width}
                height={page.device.height}
                maxWidth={page.device.maxWidth}
                label={`Your avatar as it will look on ${label}: ${page.label}`}
              >
                <page.Page />
              </ScaledPage>
            </ExampleAvatarsContext>
          ) : (
            <Box
              sx={{
                position: 'relative',
                width: '100%',
                maxWidth: 480,
                borderRadius: '14px',
                overflow: 'hidden',
              }}
            >
              <AvatarImage src={imageUrl} alt={alt} />
              {isGenerated && <AIBadge />}
            </Box>
          )}
        </Box>
        <Typography
          variant="caption"
          component="p"
          color="text.secondary"
          sx={{ mt: 1, textAlign: 'center', textWrap: 'balance' }}
        >
          {page?.device.note ?? 'The full picture, nothing cropped.'}
        </Typography>
      </Box>

      <Stack spacing={2} sx={{ gridArea: 'details' }}>
        <SmallSizes
          imageUrl={imageUrl}
          sizes={smallSizes}
          borderRadius={borderRadius}
        />
        {prompt && (
          <Typography variant="body2" sx={{ overflowWrap: 'anywhere' }}>
            “{prompt}”
          </Typography>
        )}
        <Typography sx={{ fontSize: 11, color: 'text.secondary' }}>
          Discord, Steam, Xbox, PlayStation and Twitch are trademarks of their
          respective owners. MyProfileAvatar is not affiliated with or endorsed
          by them.
        </Typography>
      </Stack>
    </Box>
  );
}
