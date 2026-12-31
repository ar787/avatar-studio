import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';

import AppLink from '@ui/components/Link';

const links = [
  { href: '/terms#prices', label: 'Prices' },
  { href: '/terms', label: 'Terms' },
  { href: '/refunds', label: 'Refunds' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/support', label: 'Support' },
];

export default function Footer() {
  return (
    <Stack
      component="footer"
      direction="row"
      sx={{
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: 1,
        pb: { xs: 'calc(96px + env(safe-area-inset-bottom))', md: 4 },
      }}
    >
      <AppLink
        to="/guides"
        variant="caption"
        color="text.secondary"
        underline="hover"
        sx={{ p: 1 }}
      >
        Guides
      </AppLink>
      {links.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          variant="caption"
          color="text.secondary"
          underline="hover"
          sx={{ p: 1 }}
        >
          {label}
        </Link>
      ))}
    </Stack>
  );
}
