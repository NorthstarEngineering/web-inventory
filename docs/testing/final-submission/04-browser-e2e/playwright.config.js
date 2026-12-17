import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  reporter: [['list'], ['html', { outputFolder: '../docs/testing/evidence/browser-e2e/html', open: 'never' }]],
  outputDir: '../docs/testing/evidence/browser-e2e/results',
  use: { baseURL: 'http://127.0.0.1:5173', ...devices['Desktop Chrome'], screenshot: 'only-on-failure', trace: 'retain-on-failure', video: 'retain-on-failure' },
});
