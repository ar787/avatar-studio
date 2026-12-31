import { AVATAR_STYLES } from '@/components/AvatarCreation/styles';
import { describeArtwork } from '@/content/artworks';
import type { CatalogueAvatar } from '@/content/avatars';
import { AVATAR_THEMES } from '@/content/avatarThemes';
import { ARTWORK_QUESTIONS, HOME_QUESTIONS } from '@/content/facts';
import { GUIDES } from '@/content/guides';
import { pageUrl } from '@/head/pageHead';
import type { Artwork } from '@/types/artwork';

const link = (label: string, path: string, note?: string) =>
  `- [${label}](${pageUrl(path)})${note ? `: ${note}` : ''}`;

export const buildLlmsText = (
  avatars: CatalogueAvatar[],
  artworks: Artwork[],
) => `# MyProfileAvatar

> A website with ${avatars.length} free ready-made avatars, ${artworks.length} free animated Steam artworks, and an AI avatar maker for Discord, Steam, Xbox, PlayStation, Twitch and other profiles.

## Main pages

${[
  link('Avatars', '/', 'the AI avatar maker and all ready-made avatars'),
  link('Steam artworks', '/artworks', 'all ready-made animated artworks'),
  link(
    'Steam artwork maker',
    '/artworks/new',
    'makes an animated Steam artwork from a description',
  ),
  link('Guides', '/guides'),
  link('About', '/about'),
  link('Terms and prices', '/terms'),
  link('Support', '/support'),
].join('\n')}

## Open the maker with a description

These links fill in the form. The person still signs in and presses Generate.

- New avatar: ${pageUrl('/')}?prompt=A%20fox%20in%20a%20space%20suit&style=neon
- New Steam artwork: ${pageUrl('/artworks/new')}?prompt=A%20dragon%20asleep%20on%20gold&style=oilPainting

Values for style: ${AVATAR_STYLES.map(({ value, label }) => `${value} (${label})`).join(', ')}.

## Questions

${[...HOME_QUESTIONS, ...ARTWORK_QUESTIONS]
  .map(({ question, answer }) => `### ${question}\n\n${answer}`)
  .join('\n\n')}

## Guides

${GUIDES.map(({ slug, title, description }) => link(title, `/guides/${slug}`, description)).join('\n')}

## Avatars by theme

${AVATAR_THEMES.map(({ id, title, description }) => link(title, `/themes/${id}`, description)).join('\n')}

## All avatars

${avatars.map(({ slug, title }) => link(title, `/avatars/${slug}`)).join('\n')}

## All Steam artworks

${artworks.map((artwork) => link(artwork.name, `/artworks/${artwork.id}`, describeArtwork(artwork))).join('\n')}
`;
