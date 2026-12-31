import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';

import { useAdConsent } from '@hooks/useAdConsent';
import AppLink from '@ui/components/Link';

const links = [
  { href: '/terms#prices', label: 'Prices' },
  { href: '/terms', label: 'Terms' },
  { href: '/refunds', label: 'Refunds' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/support', label: 'Support' },
];

const linkStyle = {
  variant: 'caption',
  color: 'text.secondary',
  underline: 'hover',
  sx: { p: 1 },
} as const;

export default function Footer() {
  const { needsConsent, changeConsent } = useAdConsent();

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
      <AppLink to="/guides" {...linkStyle}>
        Guides
      </AppLink>
      {links.map(({ href, label }) => (
        <Link key={href} href={href} {...linkStyle}>
          {label}
        </Link>
      ))}
      {needsConsent && (
        <Link component="button" onClick={changeConsent} {...linkStyle}>
          Privacy and cookie settings
        </Link>
      )}
    </Stack>
  );
}
