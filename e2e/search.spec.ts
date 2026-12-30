import { setTimeout as wait } from 'node:timers/promises';
import type { Page } from '@playwright/test';

import { expect, test, visit } from './fixtures';
import { READY_MADE_AVATAR } from './testServer';

const SITE_URL = 'https://myprofileavatar.com';
const AVATAR_PATH = '/avatars/old-circus-clown-with-a-ruffled-collar';

const PAGES = [
  { path: '/', heading: 'AI avatar maker and free avatars' },
  { path: AVATAR_PATH, heading: READY_MADE_AVATAR },
  { path: '/themes/horror', heading: 'Horror avatars' },
  { path: '/artworks', heading: 'Steam artworks' },
  { path: '/artworks/horned-knight', heading: 'Horned Knight' },
  { path: '/artworks/new', heading: 'Steam artwork maker' },
  { path: '/guides', heading: 'Guides' },
  {
    path: '/guides/discord-avatar',
    heading: 'How to change your Discord avatar',
  },
  { path: '/about', heading: 'About MyProfileAvatar' },
];

const LEGAL_PATHS = ['/terms', '/privacy', '/refunds', '/support'];

const countOf = (page: Page, selector: string) =>
  page.locator(selector).count();

const canonicalOf = (page: Page) =>
  page.locator('link[rel="canonical"]').getAttribute('href');

const structuredDataOf = async (page: Page) => {
  const texts = await page
    .locator('script[type="application/ld+json"]')
    .allTextContents();
  return texts.map((text) => JSON.parse(text)['@type']);
};

test.describe('Without JavaScript, as most AI agents read the site', () => {
  test.use({ javaScriptEnabled: false });

  for (const { path, heading } of PAGES) {
    test(`${path} has its text and its own description`, async ({ page }) => {
      const response = await page.goto(path);

      expect(response?.status()).toBe(200);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading);
      await expect(page).toHaveTitle(/ \| MyProfileAvatar$/);
      expect(await countOf(page, 'title')).toBe(1);
      expect(await countOf(page, 'meta[name="description"]')).toBe(1);
      expect(await countOf(page, 'meta[name="google-adsense-account"]')).toBe(
        1,
      );
      expect(await canonicalOf(page)).toBe(`${SITE_URL}${path}`);
    });
  }

  test('each page has a different title and description', async ({ page }) => {
    const texts = new Set<string | null>();
    for (const { path } of PAGES) {
      await page.goto(path);
      texts.add(await page.title());
      texts.add(
        await page.locator('meta[name="description"]').getAttribute('content'),
      );
    }

    expect(texts.size).toBe(PAGES.length * 2);
  });

  test('the home page links to each avatar', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: READY_MADE_AVATAR }).click();

    await expect(page).toHaveURL(AVATAR_PATH);
    await expect(page.getByText('512 × 512 pixels')).toBeVisible();
  });

  test('an avatar page has data for the picture search', async ({ page }) => {
    await page.goto(AVATAR_PATH);

    expect(await structuredDataOf(page)).toEqual([
      'ImageObject',
      'BreadcrumbList',
    ]);
  });

  for (const path of LEGAL_PATHS) {
    test(`${path} has a menu`, async ({ page }) => {
      await page.goto(path);
      await page
        .getByRole('link', { name: 'MyProfileAvatar', exact: true })
        .click();

      await expect(page).toHaveURL('/');
    });
  }
});

for (const { path, heading } of PAGES) {
  test(`${path} starts without an error`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', ({ message }) => errors.push(message));
    await visit(page, path);

    await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading);
    expect(errors).toEqual([]);
    expect(await countOf(page, 'title')).toBe(1);
  });
}

test('the page keeps its place when a visitor scrolls before it starts', async ({
  page,
}) => {
  await page.goto('/about', { waitUntil: 'commit' });
  await page.evaluate(() => window.scrollTo(0, 200));
  await page.waitForLoadState('networkidle');

  expect(await page.evaluate(() => window.scrollY)).toBeCloseTo(200, -1);
});

test('a slow page opens at the top after a quick scroll and click', async ({
  page,
}) => {
  await visit(page, '/');
  await page.route('**/assets/*.js', async (route) => {
    await wait(300);
    await route.continue();
  });
  await page.evaluate(() => {
    window.scrollTo(0, 400);
    document.querySelector<HTMLElement>('a[href="/about"]')?.click();
  });

  await expect(
    page.getByRole('heading', { name: 'About MyProfileAvatar' }),
  ).toBeInViewport();
});

for (const path of ['/nothing', '/avatars/nothing', '/guides/nothing']) {
  test(`${path} shows that the page does not exist`, async ({ page }) => {
    const response = await page.goto(path);

    expect(response?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      "We can't find this page",
    );
    await expect(page).toHaveTitle('Page not found | MyProfileAvatar');
    await page.getByRole('link', { name: 'See all avatars' }).click();
    await expect(page).toHaveTitle(/^AI avatar maker/);
  });
}

test('the sitemap has the public pages only', async ({ request }) => {
  const robots = await (await request.get('/robots.txt')).text();
  expect(robots).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);

  const sitemap = await (await request.get('/sitemap.xml')).text();
  for (const path of [...PAGES.map((page) => page.path), ...LEGAL_PATHS]) {
    expect(sitemap).toContain(`<loc>${SITE_URL}${path}</loc>`);
  }
  expect(sitemap).not.toContain('/settings');
});

test('llms.txt describes the site for AI agents', async ({ request }) => {
  const text = await (await request.get('/llms.txt')).text();

  expect(text).toMatch(/^# MyProfileAvatar\n/);
  expect(text).toContain(`[${READY_MADE_AVATAR}](${SITE_URL}${AVATAR_PATH})`);
});

test('private pages stay out of the search', async ({ request }) => {
  for (const path of ['/settings', '/sign-in', '/albums', '/albums/album-1']) {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    expect(response.headers()['x-robots-tag']).toBe('noindex');
  }
});

test('a link fills in the avatar form', async ({ page }) => {
  await page.goto('/?prompt=A%20fox%20in%20a%20space%20suit&style=neon');

  await expect(
    page.getByRole('textbox', { name: 'Describe your avatar' }),
  ).toHaveValue('A fox in a space suit');
  await expect(page.getByRole('button', { name: 'Neon' })).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await expect(page).toHaveURL('/');
});

test('a link fills in the artwork form', async ({ page }) => {
  await page.goto('/artworks/new?prompt=A%20dragon%20asleep%20on%20gold');

  await expect(page.getByRole('textbox', { name: 'Describe it' })).toHaveValue(
    'A dragon asleep on gold',
  );
});
