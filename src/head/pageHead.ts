export const SITE_NAME = 'MyProfileAvatar';
export const SITE_URL = 'https://myprofileavatar.com';

export type HeadImage = {
  url: string;
  width: number;
  height: number;
  alt: string;
};

type PageHead = {
  path: string;
  title: string;
  description: string;
  image?: HeadImage;
  data?: object[];
};

const SHARE_IMAGE: HeadImage = {
  url: `${SITE_URL}/share.jpg`,
  width: 1200,
  height: 630,
  alt: 'Ready-made avatars from MyProfileAvatar',
};

export const pageUrl = (path: string) => `${SITE_URL}${path}`;

export const pageHead = ({
  path,
  title,
  description,
  image = SHARE_IMAGE,
  data = [],
}: PageHead) => {
  const url = pageUrl(path);
  const isWide = image.width > image.height;

  return {
    meta: [
      { title: `${title} | ${SITE_NAME}` },
      { name: 'description', content: description },
      { property: 'og:site_name', content: SITE_NAME },
      { property: 'og:type', content: 'website' },
      { property: 'og:url', content: url },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:image', content: image.url },
      { property: 'og:image:width', content: String(image.width) },
      { property: 'og:image:height', content: String(image.height) },
      { property: 'og:image:alt', content: image.alt },
      {
        name: 'twitter:card',
        content: isWide ? 'summary_large_image' : 'summary',
      },
    ],
    links: [{ rel: 'canonical', href: url }],
    scripts: data.map((item) => ({
      type: 'application/ld+json',
      children: JSON.stringify(item).replaceAll('<', '\\u003c'),
    })),
  };
};
