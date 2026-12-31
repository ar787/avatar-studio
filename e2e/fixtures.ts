import { test as base, expect, type Page } from '@playwright/test';

import { TestServer, USER } from './testServer';

type Fixtures = {
  server: TestServer;
  signIn: () => Promise<void>;
};

export const visit = async (page: Page, path: string) => {
  await page.goto(path);
  await page.waitForLoadState('networkidle');
};

const signInAs = async (page: Page) => {
  await page.goto('/sign-in');
  await page.getByPlaceholder('Email Address').fill(USER.email);
  await page.getByPlaceholder('Password').fill(USER.password);
  await page.getByRole('button', { name: 'Sign In', exact: true }).click();
  await expect(
    page.getByRole('heading', { name: 'AI avatar maker and free avatars' }),
  ).toBeVisible();
};

export const test = base.extend<Fixtures>({
  server: [
    async ({ context }, provide) => {
      const server = new TestServer();
      await server.start(context);
      await provide(server);
    },
    { auto: true },
  ],
  signIn: async ({ page }, provide) => {
    await provide(() => signInAs(page));
  },
});

export { expect };
