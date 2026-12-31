import type { HeadImage } from '@/head/pageHead';
import { pageUrl } from '@/head/pageHead';

export type SitemapEntry = {
  path: string;
  images?: HeadImage[];
};

const escapeXml = (text: string) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

const toUrl = ({ path, images = [] }: SitemapEntry) =>
  [
    '  <url>',
    `    <loc>${escapeXml(pageUrl(path))}</loc>`,
    ...images.map(
      ({ url }) =>
        `    <image:image><image:loc>${escapeXml(url)}</image:loc></image:image>`,
    ),
    '  </url>',
  ].join('\n');

export const buildSitemap = (
  entries: SitemapEntry[],
) => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries.map(toUrl).join('\n')}
</urlset>
`;
