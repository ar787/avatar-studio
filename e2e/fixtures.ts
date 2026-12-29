import { test as base, expect, type Page } from '@playwright/test';

import { TestServer, USER } from './testServer';

type Fixtures = {
  server: TestServer;
  signIn: () => Promise<void>;
};

const signInAs = async (page: Page) => {
  await page.goto('/sign-in');
  await page.getByPlaceholder('Email Address').fill(USER.email);
  await page.getByPlaceholder('Password').fill(USER.password);
  await page.getByRole('button', { name: 'Sign In', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Avatars' })).toBeVisible();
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
