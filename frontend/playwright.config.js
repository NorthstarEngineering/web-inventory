import { defineConfig, devices } from '@playwright/test';

const evidenceRun = process.env.PW_EVIDENCE_RUN || new Date().toISOString().replaceAll(':', '-');
const evidenceRoot = `../docs/testing/evidence/browser-e2e/runs/${evidenceRun}`;

export default defineConfig({
  testDir: './e2e',
  reporter: [['list'], ['html', { outputFolder: `${evidenceRoot}/html`, open: 'never' }]],
  outputDir: `${evidenceRoot}/results`,
  use: { baseURL: process.env.PW_BASE_URL || 'http://127.0.0.1:5173', ...devices['Desktop Chrome'], screenshot: 'only-on-failure', trace: 'retain-on-failure', video: 'retain-on-failure' },
});
