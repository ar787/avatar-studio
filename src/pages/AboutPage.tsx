import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import PhotoLibraryIcon from '@mui/icons-material/PhotoLibraryOutlined';
import PhotoAlbumIcon from '@mui/icons-material/PhotoAlbumOutlined';
import DownloadIcon from '@mui/icons-material/FileDownloadOutlined';

import { PageHeader } from '@/components/PageHeader';

const features = [
  {
    icon: AutoAwesomeIcon,
    title: 'AI Avatar Generation',
    description:
      'Describe what you want in a prompt and generate stunning AI-powered avatars in seconds.',
  },
  {
    icon: PhotoLibraryIcon,
    title: 'Personal Library',
    description:
      'Browse and manage all your generated avatars in one place, organized and ready to use.',
  },
  {
    icon: PhotoAlbumIcon,
    title: 'Albums',
    description:
      'Group your favorite avatars into albums for easy access and sharing.',
  },
  {
    icon: DownloadIcon,
    title: 'Easy Downloads',
    description:
      'Download any avatar in high resolution with a single click — yours to keep.',
  },
];

const steps = [
  'Create an account or sign in with Google.',
  'Write a prompt describing the avatar you want.',
  'Generate your AI avatar instantly.',
  'Save your favorites to albums and download them anytime.',
];

export default function AboutPage() {
  return (
    <Box sx={{ maxWidth: 720, mx: 'auto' }}>
      <PageHeader title="About" />

      <Stack spacing={4}>
        <Section title="What is MyProfileAvatar?">
          <Typography color="text.secondary">
            MyProfileAvatar is an AI-powered avatar platform that lets you
            generate unique, high-quality avatars from a simple text prompt.
            Whether you want a professional headshot, an artistic portrait, or
            something completely out of the ordinary — just describe it and
            we'll create it for you.
          </Typography>
        </Section>

        <Section title="Features">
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

        <Section title="How it works">
          <Stack
            component="ol"
            sx={{
              m: 0,
              px: 2.5,
              py: 0.5,
              listStyle: 'none',
              borderRadius: '20px',
              backgroundColor: 'surface.background',
            }}
          >
            {steps.map((step, index) => (
              <Box
                component="li"
                key={step}
                sx={{
                  display: 'flex',
                  gap: 2,
                  py: 1.75,
                  '&:not(:last-child)': {
                    borderBottom: '1px solid',
                    borderColor: 'surface.border',
                  },
                }}
              >
                <Typography sx={{ fontWeight: 600, color: 'primary.light' }}>
                  {index + 1}
                </Typography>
                <Typography>{step}</Typography>
              </Box>
            ))}
          </Stack>
        </Section>
      </Stack>
    </Box>
  );
}

type SectionProps = {
  title: string;
  children: ReactNode;
};

function Section({ title, children }: Readonly<SectionProps>) {
  return (
    <Box component="section">
      <Typography variant="h3" component="h2" sx={{ mb: 1.25 }}>
        {title}
      </Typography>
      {children}
    </Box>
  );
}
