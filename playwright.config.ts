import { defineConfig, devices } from '@playwright/test';

const baseURL = 'http://localhost:4321/pearl-and-poise-medspa/';

export default defineConfig({
  testDir: 'e2e',
  use: { baseURL },
  webServer: { command: 'npm run preview', url: baseURL, reuseExistingServer: !process.env['CI'] },
  projects: [
    { name: 'phone', use: { ...devices['Desktop Chrome'], viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } },
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
  ],
});
