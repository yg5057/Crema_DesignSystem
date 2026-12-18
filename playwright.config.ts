import { defineConfig, devices } from '@playwright/test';

const baseURL = 'http://127.0.0.1:6010';

export default defineConfig({
  testDir: './harness',
  outputDir: './harness/results/artifacts',
  updateSnapshots: 'none',
  reporter: [['dot'], ['json', { outputFile: 'harness/results/report.json' }]],
  workers: 2,
  timeout: 60_000,
  expect: { timeout: 8_000 },
  use: {
    ...devices['Desktop Chrome'],
    baseURL,
    viewport: { width: 1280, height: 800 },
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'npm exec -- storybook dev --ci --quiet --exact-port --host 127.0.0.1 --port 6010',
    url: `${baseURL}/iframe.html`,
    timeout: 180_000,
    reuseExistingServer: false,
    stdout: 'ignore',
    stderr: 'ignore',
  },
});
