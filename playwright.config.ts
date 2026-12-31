import { defineConfig, devices } from '@playwright/test';

const PORT = 4173;
const OUT_DIR = 'dist-e2e';

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chrome', use: devices['Desktop Chrome'] },
    { name: 'safari', use: devices['Desktop Safari'] },
    { name: 'firefox', use: devices['Desktop Firefox'] },
    { name: 'iphone', use: devices['iPhone 15'] },
  ],
  webServer: {
    command: [
      `npx vite build --outDir ${OUT_DIR}`,
      'npx vite build --ssr src/prerender/index.ts --outDir dist-ssr',
      `node --import ./e2e/testCatalogue.ts scripts/prerender.js ${OUT_DIR}`,
      `npx vite preview --outDir ${OUT_DIR} --port ${PORT} --strictPort`,
    ].join(' && '),
    port: PORT,
    reuseExistingServer: false,
    timeout: 180_000,
    env: {
      VITE_API_KEY: 'test-key',
      VITE_AUTH_DOMAIN: 'localhost',
      VITE_PROJECT_ID: 'test-project',
      VITE_STORAGE_BUCKET: 'test-bucket',
      VITE_MESSAGING_SENDER_ID: '1',
      VITE_APP_ID: '1:1:web:1',
      VITE_MEASUREMENT_ID: 'G-TEST',
      VITE_REWARDED_AD_UNIT: '/test/rewarded',
    },
  },
});
