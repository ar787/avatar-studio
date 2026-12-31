import type { Page } from '@playwright/test';

import { expect, test, visit } from './fixtures';
import { READY_MADE_AVATAR } from './testServer';

const adOffer = (page: Page) =>
  page.getByRole('dialog', { name: 'Watch an ad to download' });

const ad = (page: Page) => page.frameLocator('[title="Advertisement"]');

const openAvatar = async (page: Page) => {
  await visit(page, '/');
  await page.getByRole('link', { name: READY_MADE_AVATAR }).click();
};

const downloadAvatar = (page: Page) =>
  page.getByRole('button', { name: 'Download avatar' }).click();

const watchAd = async (page: Page) => {
  await page.getByRole('button', { name: 'Watch ad' }).click();
  await ad(page).getByRole('button', { name: 'End of the ad' }).click();
  await ad(page).getByRole('button', { name: 'Close the ad' }).click();
};

const countDownloads = (page: Page) => {
  const names: string[] = [];
  page.on('download', (download) => names.push(download.suggestedFilename()));
  return names;
};

test.describe('When there is an ad', () => {
  test.beforeEach(({ server }) => {
    server.ads = 'ready';
  });

  test('the avatar is saved after the ad, and saved again without one', async ({
    page,
  }) => {
    const downloads = countDownloads(page);
    await openAvatar(page);

    await downloadAvatar(page);
    await expect(adOffer(page)).toBeVisible();
    expect(downloads).toHaveLength(0);

    await watchAd(page);
    await expect.poll(() => downloads.length).toBe(1);
    await expect(adOffer(page)).toBeHidden();

    await downloadAvatar(page);
    await expect.poll(() => downloads.length).toBe(2);
  });

  test('one ad is for both files of an artwork', async ({ page }) => {
    const downloads = countDownloads(page);
    await visit(page, '/artworks/horned-knight');

    await page.getByRole('button', { name: 'Download both files' }).click();
    await watchAd(page);

    await expect
      .poll(() => downloads.toSorted())
      .toEqual(['horned-knight-main.gif', 'horned-knight-side.gif']);
  });

  test('each showcase of an artwork has its own ad', async ({ page }) => {
    const downloads = countDownloads(page);
    await visit(page, '/artworks/horned-knight');
    await page.getByRole('button', { name: 'Download main piece' }).click();
    await watchAd(page);
    await page.getByRole('button', { name: 'Download side piece' }).click();
    await expect.poll(() => downloads.length).toBe(2);

    await page.getByRole('tab', { name: 'Featured Artwork' }).click();
    await page.getByRole('button', { name: 'Download the file' }).click();

    await expect(adOffer(page)).toBeVisible();
  });

  test('nothing is saved when the visitor does not want the ad', async ({
    page,
  }) => {
    const downloads = countDownloads(page);
    await openAvatar(page);
    await downloadAvatar(page);

    await page.getByRole('button', { name: 'Not now' }).click();

    await expect(adOffer(page)).toBeHidden();
    await expect(
      page.getByRole('button', { name: 'Download avatar' }),
    ).toBeEnabled();
    expect(downloads).toHaveLength(0);
  });

  test('an ad that the visitor did not want is offered again', async ({
    page,
    server,
  }) => {
    server.ads = 'single';
    const downloads = countDownloads(page);
    await openAvatar(page);
    await downloadAvatar(page);
    await page.getByRole('button', { name: 'Not now' }).click();
    await expect(adOffer(page)).toBeHidden();

    await downloadAvatar(page);
    await watchAd(page);

    await expect.poll(() => downloads.length).toBe(1);
  });

  test('nothing is saved when the visitor closes the ad too early', async ({
    page,
  }) => {
    const downloads = countDownloads(page);
    await openAvatar(page);
    await downloadAvatar(page);
    await page.getByRole('button', { name: 'Watch ad' }).click();

    await ad(page).getByRole('button', { name: 'Close the ad' }).click();

    await expect(
      page.getByRole('button', { name: 'Download avatar' }),
    ).toBeEnabled();
    expect(downloads).toHaveLength(0);

    await downloadAvatar(page);
    await expect(adOffer(page)).toBeVisible();
  });

  test('the keyboard stays in the ad', async ({ page }) => {
    await openAvatar(page);
    await downloadAvatar(page);
    await page.getByRole('button', { name: 'Watch ad' }).click();
    await expect(
      ad(page).getByRole('button', { name: 'End of the ad' }),
    ).toBeVisible();

    await page.waitForTimeout(300);

    await expect(page.locator('[title="Advertisement"]')).toBeFocused();
  });

  test('a file that the site cannot read opens without an ad', async ({
    page,
    server,
  }) => {
    server.allowsStorageRequests = false;
    await openAvatar(page);
    const newTab = page.waitForEvent('popup');

    await downloadAvatar(page);

    await expect(await newTab).toHaveURL(/avatar1\.jpeg/);
    await expect(adOffer(page)).toBeHidden();
  });
});

test('an avatar page also offers the ad', async ({ page, server }) => {
  server.ads = 'ready';
  const downloads = countDownloads(page);
  await visit(page, '/avatars/old-circus-clown-with-a-ruffled-collar');

  await page.getByRole('button', { name: 'Download', exact: true }).click();
  await watchAd(page);

  await expect.poll(() => downloads.length).toBe(1);
});

test.describe('When there is no ad', () => {
  test('the avatar is saved at once', async ({ page, server }) => {
    server.ads = 'empty';
    const downloads = countDownloads(page);
    await openAvatar(page);

    await downloadAvatar(page);

    await expect.poll(() => downloads.length).toBe(1);
    await expect(adOffer(page)).toBeHidden();
  });

  test('the visitor waits for the ad service only one time', async ({
    page,
    server,
  }) => {
    server.ads = 'silent';
    const downloads = countDownloads(page);
    await page.clock.install();
    await openAvatar(page);
    await downloadAvatar(page);
    await page.clock.fastForward('00:06');
    await expect.poll(() => downloads.length).toBe(1);

    await downloadAvatar(page);

    await expect.poll(() => downloads.length).toBe(2);
  });
});

test('a visitor in Europe can change the ad consent', async ({ page }) => {
  await visit(page, '/');
  const link = page.getByRole('button', {
    name: 'Privacy and cookie settings',
  });
  await page.waitForFunction(() => 'googlefc' in window);
  await expect(link).toBeHidden();

  await page.evaluate(() => {
    const { googlefc } = window as unknown as {
      googlefc: { callbackQueue: { CONSENT_API_READY: () => void }[] };
    };
    Object.assign(window, {
      __tcfapi: (
        _command: string,
        _version: number,
        listener: (data: object, success: boolean) => void,
      ) => listener({ gdprApplies: true }, true),
    });
    Object.assign(googlefc, {
      showRevocationMessage: () => (document.title = 'Consent message'),
    });
    googlefc.callbackQueue.forEach((entry) => entry.CONSENT_API_READY());
  });
  await link.click();

  await expect(page).toHaveTitle('Consent message');
});
