import { defineConfig, devices } from '@playwright/test';

const url = 'http://localhost:4201';
const ci = !!process.env['CI'];

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: ci,
  // A retried test is still reported as flaky.
  retries: ci ? 2 : 0,
  reporter: ci ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: { baseURL: url, trace: 'retain-on-failure' },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } }
  ],
  webServer: {
    // The demo resolves the library from dist, build it so the tests never run against a stale version.
    // A production build, as deployed: it also minifies the CSS of the library.
    command: 'npm run build-npm && npx ng serve --configuration production --port 4201 --live-reload false --hmr false',
    url,
    reuseExistingServer: !ci,
    timeout: 180_000
  }
});
