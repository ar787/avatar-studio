import { readFile } from 'node:fs/promises';
import type { Download, Page } from '@playwright/test';

import { expect, test, visit } from './fixtures';
import { FILES, READY_MADE_AVATAR } from './testServer';

const ERROR = 'Download failed. Please try again later.';

const saveFiles = async (page: Page, click: () => Promise<void>, count = 1) => {
  const downloads: Download[] = [];
  page.on('download', (download) => downloads.push(download));
  await click();
  await expect.poll(() => downloads.length).toBe(count);
  return downloads;
};

const content = async (download: Download) => readFile(await download.path());

const contentByName = async (downloads: Download[]) =>
  Object.fromEntries(
    await Promise.all(
      downloads.map(async (download) => [
        download.suggestedFilename(),
        await content(download),
      ]),
    ),
  );

const isLinkAlive = (page: Page, download: Download) =>
  page.evaluate(
    (url) =>
      fetch(url).then(
        ({ ok }) => ok,
        () => false,
      ),
    download.url(),
  );

test.describe('Avatar downloads', () => {
  test('a visitor saves a ready-made avatar without an account', async ({
    page,
  }) => {
    await visit(page, '/');
    await page.getByRole('link', { name: READY_MADE_AVATAR }).click();

    const [download] = await saveFiles(page, () =>
      page.getByRole('button', { name: 'Download avatar' }).click(),
    );

    expect(download.suggestedFilename()).toMatch(/^avatar-\d+\.jpeg$/);
    expect(await content(download)).toEqual(FILES.readyMadeAvatar);
    await expect(page.getByText(ERROR)).toBeHidden();
  });

  test('a visitor saves a ready-made avatar from its own page', async ({
    page,
  }) => {
    await visit(page, '/avatars/old-circus-clown-with-a-ruffled-collar');

    const [download] = await saveFiles(page, () =>
      page.getByRole('button', { name: 'Download', exact: true }).click(),
    );

    expect(await content(download)).toEqual(FILES.readyMadeAvatar);
  });

  test('a user saves a ready-made avatar', async ({ page, signIn }) => {
    await signIn();
    await page.getByRole('link', { name: READY_MADE_AVATAR }).click();

    const [download] = await saveFiles(page, () =>
      page.getByRole('button', { name: 'Download avatar' }).click(),
    );

    expect(await content(download)).toEqual(FILES.readyMadeAvatar);
  });

  test('a user saves an avatar from Your creations', async ({
    page,
    signIn,
  }) => {
    await signIn();
    await page.getByRole('button', { name: /^Open creation/ }).click();

    const [download] = await saveFiles(page, () =>
      page.getByRole('button', { name: 'Download avatar' }).click(),
    );

    expect(download.suggestedFilename()).toMatch(/^avatar-\d+\.png$/);
    expect(await content(download)).toEqual(FILES.ownAvatar);
  });

  for (const { place, path } of [
    { place: 'the library', path: '/avatar-generation' },
    { place: 'an album', path: '/albums/album-1' },
  ]) {
    test(`a user saves an avatar from ${place}`, async ({ page, signIn }) => {
      await signIn();
      await visit(page, path);
      await page.getByRole('button', { name: 'Open avatar' }).click();

      const [download] = await saveFiles(page, () =>
        page
          .getByRole('dialog')
          .getByRole('button', { name: 'Download avatar' })
          .click(),
      );

      expect(await content(download)).toEqual(FILES.ownAvatar);
    });
  }

  test('the site shows a message when the server cannot send the avatar', async ({
    page,
    server,
    signIn,
  }) => {
    server.failsDownloads = true;
    await signIn();
    await page.getByRole('button', { name: /^Open creation/ }).click();
    await page.getByRole('button', { name: 'Download avatar' }).click();

    await expect(page.getByText(ERROR)).toBeVisible();
  });
});

test.describe('Artwork downloads', () => {
  test('a visitor saves both files of an artwork', async ({ page }) => {
    await visit(page, '/artworks/horned-knight');

    const downloads = await saveFiles(
      page,
      () => page.getByRole('button', { name: 'Download both files' }).click(),
      2,
    );

    expect(await contentByName(downloads)).toEqual({
      'horned-knight-main.gif': FILES.mainPiece,
      'horned-knight-side.gif': FILES.sidePiece,
    });
  });

  test('a visitor saves one file of an artwork', async ({ page }) => {
    await visit(page, '/artworks/horned-knight');

    const downloads = await saveFiles(page, () =>
      page.getByRole('button', { name: 'Download side piece' }).click(),
    );

    expect(await contentByName(downloads)).toEqual({
      'horned-knight-side.gif': FILES.sidePiece,
    });
  });

  test('a visitor saves the file for a Featured Artwork', async ({ page }) => {
    await visit(page, '/artworks/horned-knight');
    await page.getByRole('tab', { name: 'Featured Artwork' }).click();

    const downloads = await saveFiles(page, () =>
      page.getByRole('button', { name: 'Download the file' }).click(),
    );

    expect(await contentByName(downloads)).toEqual({
      'horned-knight-featured.gif': FILES.featuredPiece,
    });
  });

  test('a user saves both files of their own artwork', async ({
    page,
    signIn,
  }) => {
    await signIn();
    await visit(page, '/artworks/library/own-artwork');

    const downloads = await saveFiles(
      page,
      () => page.getByRole('button', { name: 'Download both files' }).click(),
      2,
    );

    expect(await contentByName(downloads)).toEqual({
      'my-artwork-main.gif': FILES.mainPiece,
      'my-artwork-side.gif': FILES.sidePiece,
    });
  });
});

test.describe('When a download stops the other requests of its page, as in Safari', () => {
  test.beforeEach(({ page }) =>
    page.addInitScript(() => {
      addEventListener('click', ({ target }) => {
        if ((target as Element).matches('a[download]')) stop();
      });
    }),
  );

  test('a visitor saves both files of an artwork', async ({ page, server }) => {
    server.slowFile = 'main.gif';
    await visit(page, '/artworks/horned-knight');

    const downloads = await saveFiles(
      page,
      () => page.getByRole('button', { name: 'Download both files' }).click(),
      2,
    );

    expect(await contentByName(downloads)).toEqual({
      'horned-knight-main.gif': FILES.mainPiece,
      'horned-knight-side.gif': FILES.sidePiece,
    });
  });
});

test.describe('While the browser asks to allow downloads', () => {
  test.beforeEach(({ page }) => page.clock.install());

  test('the avatar file waits for the answer', async ({ page }) => {
    await visit(page, '/');
    await page.getByRole('link', { name: READY_MADE_AVATAR }).click();
    const [download] = await saveFiles(page, () =>
      page.getByRole('button', { name: 'Download avatar' }).click(),
    );

    await page.clock.fastForward('05:00');

    expect(await isLinkAlive(page, download)).toBe(true);
  });

  test('both artwork files wait for the answer', async ({ page }) => {
    await visit(page, '/artworks/horned-knight');
    const downloads = await saveFiles(
      page,
      () => page.getByRole('button', { name: 'Download both files' }).click(),
      2,
    );

    await page.clock.fastForward('05:00');

    for (const download of downloads) {
      expect(await isLinkAlive(page, download)).toBe(true);
    }
  });
});

test.describe('When the file storage refuses the address of the site', () => {
  test.beforeEach(({ server }) => {
    server.allowsStorageRequests = false;
  });

  test('a ready-made avatar opens in a new tab', async ({ page }) => {
    await visit(page, '/');
    await page.getByRole('link', { name: READY_MADE_AVATAR }).click();
    const newTab = page.waitForEvent('popup');
    await page.getByRole('button', { name: 'Download avatar' }).click();

    await expect(await newTab).toHaveURL(/avatar1\.jpeg/);
  });

  test('an artwork file opens in a new tab', async ({ page }) => {
    await visit(page, '/artworks/horned-knight');
    const newTab = page.waitForEvent('popup');
    await page.getByRole('button', { name: 'Download side piece' }).click();

    await expect(await newTab).toHaveURL(/side\.gif/);
  });
});
