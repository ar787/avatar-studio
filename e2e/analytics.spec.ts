import type { Page } from '@playwright/test';

import { expect, test, visit } from './fixtures';
import { READY_MADE_AVATAR, USER } from './testServer';

const eventsOf = (page: Page) =>
  page.evaluate(() => {
    const { dataLayer = [] } = window as { dataLayer?: ArrayLike<unknown>[] };
    return dataLayer
      .map((entry) => Array.from(entry))
      .filter(([command]) => command === 'event')
      .map(([, name, params]) => {
        const details = { ...(params as Record<string, unknown>) };
        delete details.send_to;
        return [name, details];
      });
  });

const expectEvents = (page: Page, events: [string, object][]) =>
  expect.poll(() => eventsOf(page)).toEqual(events);

test('a new account sends one sign-up event', async ({ page }) => {
  await visit(page, '/sign-up');
  await page.getByPlaceholder('Email Address').fill(USER.email);
  await page
    .getByPlaceholder('Password *', { exact: true })
    .fill(USER.password);
  await page.getByPlaceholder('Confirm password').fill(USER.password);
  await page.getByRole('button', { name: 'Sign Up', exact: true }).click();
  await expect(
    page.getByRole('heading', { name: 'AI avatar maker and free avatars' }),
  ).toBeVisible();

  await expectEvents(page, [['sign_up', { method: 'password' }]]);
});

test('a sign-in sends one event, and a return visit sends none', async ({
  page,
  signIn,
}) => {
  await signIn();
  await expectEvents(page, [['login', { method: 'password' }]]);

  await page.reload();
  await page.getByRole('button', { name: /^Open creation/ }).click();
  await page.getByRole('button', { name: 'Download avatar' }).click();

  await expectEvents(page, [['download_image', { image_type: 'own' }]]);
});

test('a new avatar sends its style, and its download is counted', async ({
  page,
  signIn,
}) => {
  await signIn();
  await page
    .getByRole('textbox', { name: 'Describe your avatar' })
    .fill('A robot DJ');
  await page.getByRole('button', { name: 'Neon' }).click();
  await page.getByRole('button', { name: /^Generate/ }).click();
  await page.getByRole('button', { name: 'Download', exact: true }).click();

  await expectEvents(page, [
    ['login', { method: 'password' }],
    ['create_avatar', { style: 'neon' }],
    ['download_image', { image_type: 'own' }],
  ]);
});

test('a download from the library is counted', async ({
  page,
  signIn,
  isMobile,
}) => {
  await signIn();
  await visit(page, '/avatar-generation');
  const avatar = page.getByRole('button', { name: 'Open avatar' });
  await (isMobile ? avatar.click() : avatar.hover());
  await page.getByRole('button', { name: 'Download avatar' }).click();

  await expectEvents(page, [['download_image', { image_type: 'own' }]]);
});

test('a watched ad is counted before the download', async ({
  page,
  server,
}) => {
  server.ads = 'ready';
  await visit(page, '/');
  await page.getByRole('link', { name: READY_MADE_AVATAR }).click();
  await page.getByRole('button', { name: 'Download avatar' }).click();
  await page.getByRole('button', { name: 'Watch ad' }).click();
  const ad = page.frameLocator('[title="Advertisement"]');
  await ad.getByRole('button', { name: 'End of the ad' }).click();
  await ad.getByRole('button', { name: 'Close the ad' }).click();

  await expectEvents(page, [
    ['download_ad', { result: 'watched' }],
    ['download_image', { image_type: 'ready_made', image_name: 'avatar1' }],
  ]);
});

test('a new artwork sends its style', async ({ page, signIn }) => {
  await signIn();
  await visit(page, '/artworks/new');
  await page
    .getByRole('textbox', { name: 'Describe it' })
    .fill('A dragon asleep on gold');
  await page.getByRole('button', { name: 'Neon' }).click();
  await page.getByRole('button', { name: /^Generate/ }).click();
  await expect(page).toHaveURL(/\/artworks\/library\/new-artwork$/);

  await expectEvents(page, [['create_artwork', { style: 'neon' }]]);
});

test('a refused description sends no event', async ({
  page,
  server,
  signIn,
}) => {
  server.refusesDescriptions = true;
  await signIn();
  await page
    .getByRole('textbox', { name: 'Describe your avatar' })
    .fill('A famous actor');
  await page.getByRole('button', { name: /^Generate/ }).click();
  await expect(page.getByText("We can't make that one.")).toBeVisible();

  await expectEvents(page, [['login', { method: 'password' }]]);
});

test('a download of a ready-made avatar sends its name', async ({ page }) => {
  await visit(page, '/');
  await page.getByRole('link', { name: READY_MADE_AVATAR }).click();
  await page.getByRole('button', { name: 'Download avatar' }).click();

  await expectEvents(page, [
    ['download_image', { image_type: 'ready_made', image_name: 'avatar1' }],
  ]);
});

test('a download of a ready-made artwork sends its name', async ({ page }) => {
  await visit(page, '/artworks/horned-knight');
  await page.getByRole('button', { name: 'Download both files' }).click();

  await expectEvents(page, [
    ['download_artwork', { artwork_name: 'horned-knight' }],
  ]);
});
