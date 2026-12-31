import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { createLink } from '@tanstack/react-router';
import { styled } from '@mui/material/styles';

import { GUIDES } from '@/content/guides';

const GuideAnchor = styled('a')(({ theme }) => ({
  display: 'block',
  height: '100%',
  padding: 16,
  borderRadius: 16,
  color: 'inherit',
  textDecoration: 'none',
  backgroundColor: theme.palette.surface.background,
  transition: theme.transitions.create('background-color', {
    duration: theme.transitions.duration.shorter,
  }),
  '&:hover': { backgroundColor: theme.palette.surface.elevated },
  '&:focus-visible': {
    outline: `2px solid ${theme.palette.primary.light}`,
    outlineOffset: 2,
  },
}));

const GuideLink = createLink(GuideAnchor);

type GuideLinksProps = {
  except?: string;
};

export default function GuideLinks({ except }: Readonly<GuideLinksProps>) {
  return (
    <Box
      component="ul"
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: 'minmax(0, 1fr)',
          sm: 'repeat(2, minmax(0, 1fr))',
          md: 'repeat(3, minmax(0, 1fr))',
        },
        gap: 1.25,
        m: 0,
        p: 0,
        listStyle: 'none',
      }}
    >
      {GUIDES.filter(({ slug }) => slug !== except).map(
        ({ slug, title, name }) => (
          <li key={slug}>
            <GuideLink to="/guides/$guideSlug" params={{ guideSlug: slug }}>
              <Typography variant="caption" color="text.secondary">
                {name}
              </Typography>
              <Typography variant="subtitle2" component="p">
                {title}
              </Typography>
            </GuideLink>
          </li>
        ),
      )}
    </Box>
  );
}
