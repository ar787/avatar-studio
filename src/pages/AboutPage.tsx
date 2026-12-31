import Box from '@mui/material/Box';
import MuiLink from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import PhotoAlbumIcon from '@mui/icons-material/PhotoAlbumOutlined';
import DownloadIcon from '@mui/icons-material/FileDownloadOutlined';

import { PageHeader } from '@/components/PageHeader';
import Section from '@/components/Section';
import StepList from '@/components/StepList';
import { AVATAR_CREDITS, FREE_CREDITS } from '@/content/facts';
import { ArtworksIcon } from '@ui/icons';

const features = [
  {
    icon: AutoAwesomeIcon,
    title: 'Create an avatar with AI',
    description:
      'Describe a picture, pick one of six styles and get your avatar in seconds. The styles are Painted, Anime, 3D toon, Pixel, Dark fantasy and Neon.',
  },
  {
    icon: DownloadIcon,
    title: 'Download a free avatar',
    description:
      'Choose a ready-made avatar and see it on Discord, Steam, Xbox, PlayStation and Twitch before you download it. You do not need an account.',
  },
  {
    icon: ArtworksIcon,
    title: 'Decorate your Steam profile',
    description:
      'Download a free animated artwork in the exact sizes for the Steam showcases, or describe your own.',
  },
  {
    icon: PhotoAlbumIcon,
    title: 'Keep your creations',
    description:
      'Your library keeps each avatar that you create. Edit the colors, and put your favorites in albums.',
  },
];

const steps = [
  `Make an account or sign in with Google. A new account gets ${FREE_CREDITS} free credits.`,
  'Describe the avatar that you want and pick a style.',
  `Generate the avatar. It uses ${AVATAR_CREDITS} credit, and you keep the credit if something goes wrong.`,
  'Look at it on example profiles and download it.',
];

export default function AboutPage() {
  return (
    <Box sx={{ maxWidth: 720, mx: 'auto' }}>
      <PageHeader title="About MyProfileAvatar" />

      <Stack spacing={4}>
        <Section title="What is MyProfileAvatar?">
          <Typography color="text.secondary">
            MyProfileAvatar is a website with avatars and Steam artworks for
            your online profiles. You can download ready-made pictures for free,
            or describe an idea and let AI draw a new one. It is made for
            players and streamers who want a profile that looks different.
          </Typography>
        </Section>

        <Section title="What you can do">
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' },
              gap: 1.5,
            }}
          >
            {features.map(({ icon: Icon, title, description }) => (
              <Stack
                key={title}
                spacing={1}
                sx={{
                  p: 2.5,
                  borderRadius: '20px',
                  backgroundColor: 'surface.background',
                }}
              >
                <Icon sx={{ fontSize: 28, color: 'primary.light' }} />
                <Typography variant="subtitle1" component="h3">
                  {title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {description}
                </Typography>
              </Stack>
            ))}
          </Box>
        </Section>

        <Section title="How to create an avatar">
          <StepList steps={steps} />
        </Section>

        <Section title="Rules for the pictures">
          <Typography color="text.secondary">
            Use the ready-made pictures on your own profiles, but do not sell
            them. We do not make pictures of real people, famous characters or
            graphic content. The{' '}
            <MuiLink href="/terms" color="primary.light">
              terms of service
            </MuiLink>{' '}
            have all the rules.
          </Typography>
        </Section>

        <Section title="Who makes it?">
          <Typography color="text.secondary">
            Erik Hovhannisyan makes and operates MyProfileAvatar. Write to{' '}
            <MuiLink
              href="mailto:myprofileavatar@gmail.com"
              color="primary.light"
            >
              myprofileavatar@gmail.com
            </MuiLink>{' '}
            with a question or an idea, or read the{' '}
            <MuiLink href="/support" color="primary.light">
              support page
            </MuiLink>
            .
          </Typography>
        </Section>
      </Stack>
    </Box>
  );
}
