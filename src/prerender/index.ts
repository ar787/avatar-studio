import { describeArtwork } from '@/content/artworks';
import { describeAvatar } from '@/content/avatars';
import { AVATAR_THEMES } from '@/content/avatarThemes';
import { GUIDES } from '@/content/guides';
import { avatarImage, posterImage } from '@/head/data';
import { SITE_NAME } from '@/head/pageHead';
import { queryKeys } from '@/hooks/queries/queryKeys';
import { getCatalogue, type Catalogue } from './catalogue';
import { buildLlmsText } from './llms';
import { renderPage, type Page } from './renderPage';
import { buildSitemap, type SitemapEntry } from './sitemap';

const LEGAL_PAGES = ['/terms', '/privacy', '/refunds', '/support'];

const NOT_FOUND_TEXT = `<noscript><h1>We can't find this page</h1><p><a href="/">See all avatars</a></p></noscript>`;

const listPages = ({
  avatars,
  artworks,
}: Catalogue): (Page & SitemapEntry)[] => [
  { path: '/', listKey: queryKeys.avatars() },
  { path: '/artworks', listKey: queryKeys.artworks() },
  { path: '/artworks/new' },
  { path: '/guides' },
  { path: '/about' },
  ...GUIDES.map(({ slug }) => ({ path: `/guides/${slug}` })),
  ...AVATAR_THEMES.map(({ id }) => ({ path: `/themes/${id}` })),
  ...avatars.map(describeAvatar).map(({ slug, title, imageUrl }) => ({
    path: `/avatars/${slug}`,
    images: [avatarImage(imageUrl, title)],
  })),
  ...artworks.map((artwork) => ({
    path: `/artworks/${artwork.id}`,
    images: [posterImage(artwork.posterUrl, describeArtwork(artwork))],
  })),
];

const failOnDoubles = (pages: Page[]) => {
  const paths = pages.map(({ path }) => path);
  const double = paths.find((path, index) => paths.indexOf(path) !== index);
  if (double) throw new Error(`Two pages have the address ${double}`);
};

export const buildFiles = async (template: string) => {
  const catalogue = await getCatalogue();
  const pages = listPages(catalogue);
  failOnDoubles(pages);

  const files: Record<string, string> = {
    'app.html': template,
    '404.html': template
      .replace(
        /<title>.*<\/title>/,
        `<title>Page not found | ${SITE_NAME}</title>`,
      )
      .replace('<body>', `<body>${NOT_FOUND_TEXT}`),
    'sitemap.xml': buildSitemap([
      ...pages,
      ...LEGAL_PAGES.map((path) => ({ path })),
    ]),
    'llms.txt': buildLlmsText(
      catalogue.avatars.map(describeAvatar),
      catalogue.artworks,
    ),
  };

  for (const page of pages) {
    const name = page.path === '/' ? 'index' : page.path.slice(1);
    files[`${name}.html`] = await renderPage(page, catalogue, template);
  }
  return files;
};
