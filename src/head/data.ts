import { AVATAR_SIZE } from '@/content/facts';
import { pageUrl, SITE_NAME, SITE_URL, type HeadImage } from './pageHead';

const CONTEXT = 'https://schema.org';

const PUBLISHER = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: pageUrl('/'),
  logo: `${SITE_URL}/app-icon.png`,
};

export const siteData = (description: string) => ({
  '@context': CONTEXT,
  '@graph': [
    {
      ...PUBLISHER,
      email: 'myprofileavatar@gmail.com',
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: pageUrl('/'),
      description,
      publisher: { '@id': PUBLISHER['@id'] },
    },
    {
      '@type': 'WebApplication',
      name: SITE_NAME,
      url: pageUrl('/'),
      description,
      applicationCategory: 'MultimediaApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: 0, priceCurrency: 'USD' },
    },
  ],
});

export const breadcrumbData = (crumbs: [name: string, path: string][]) => ({
  '@context': CONTEXT,
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map(([name, path], index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name,
    item: pageUrl(path),
  })),
});

export const imageData = (
  { url, width, height, alt }: HeadImage,
  name: string,
  path: string,
) => ({
  '@context': CONTEXT,
  '@type': 'ImageObject',
  name,
  description: alt,
  contentUrl: url,
  width,
  height,
  encodingFormat: 'image/jpeg',
  creditText: SITE_NAME,
  creator: PUBLISHER,
  license: pageUrl('/terms'),
  acquireLicensePage: pageUrl(path),
});

export const articleData = (
  title: string,
  description: string,
  path: string,
  date: string,
) => ({
  '@context': CONTEXT,
  '@type': 'Article',
  headline: title,
  description,
  url: pageUrl(path),
  image: `${SITE_URL}/share.jpg`,
  datePublished: date,
  dateModified: date,
  author: PUBLISHER,
  publisher: PUBLISHER,
});

export const avatarImage = (url: string, alt: string): HeadImage => ({
  url,
  alt,
  width: AVATAR_SIZE,
  height: AVATAR_SIZE,
});

export const posterImage = (url: string, alt: string): HeadImage => ({
  url,
  alt,
  width: 630,
  height: 946,
});
