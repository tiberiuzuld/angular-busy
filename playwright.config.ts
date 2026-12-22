import { defineConfig, devices } from '@playwright/test';

const url = 'http://localhost:4201';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env['CI'],
  reporter: 'list',
  use: { baseURL: url, trace: 'retain-on-failure' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    // The demo resolves the library from dist when present, build it so the tests never run against a stale version.
    command: 'npm run build-npm && npx ng serve --port 4201',
    url,
    timeout: 120_000
  }
});
