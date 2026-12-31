import { useLoaderData } from '@tanstack/react-router';
import Box from '@mui/material/Box';
import MuiLink from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import ArtworkCards from '@/components/Artworks/ArtworkCards';
import AvatarCards from '@/components/AvatarCards';
import FactList from '@/components/FactList';
import GuideLinks from '@/components/GuideLinks';
import { PageHeader } from '@/components/PageHeader';
import Questions from '@/components/Questions';
import Section from '@/components/Section';
import StepList from '@/components/StepList';
import Link from '@ui/components/Link';

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString('en-US', {
    dateStyle: 'long',
    timeZone: 'UTC',
  });

export default function GuidePage() {
  const { guide, checkedOn, avatars, artworks } = useLoaderData({
    from: '/_layout/guides/$guideSlug',
  });
  const { slug, title, description, facts, sections, questions, source } =
    guide;
  const hasArtworks = artworks.length > 0;

  return (
    <Box sx={{ maxWidth: 840, mx: 'auto' }}>
      <PageHeader title={title} subtitle={description} backTo="/guides" />
      <Stack spacing={4}>
        <FactList facts={facts} />

        {sections.map(({ title, steps, text }) => (
          <Section key={title} title={title}>
            {steps && <StepList steps={steps} />}
            {text && <Typography color="text.secondary">{text}</Typography>}
          </Section>
        ))}

        <Section title={hasArtworks ? 'Free artworks' : 'Free avatars'}>
          {hasArtworks ? (
            <ArtworkCards artworks={artworks} />
          ) : (
            <AvatarCards avatars={avatars} />
          )}
          <Link
            to={hasArtworks ? '/artworks' : '/'}
            sx={{ display: 'inline-block', mt: 1.5 }}
          >
            {hasArtworks ? 'See all artworks' : 'See all avatars'}
          </Link>
        </Section>

        <Questions questions={questions} />

        <Typography variant="caption" color="text.secondary">
          Checked on {formatDate(checkedOn)}.
          {source && (
            <>
              {' '}
              Source:{' '}
              <MuiLink href={source.url} color="inherit">
                {source.label}
              </MuiLink>
              .
            </>
          )}
        </Typography>

        <Section title="More guides">
          <GuideLinks except={slug} />
        </Section>
      </Stack>
    </Box>
  );
}
