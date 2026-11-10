import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './apps/site/e2e',
  fullyParallel: true,
  use: {
    baseURL: 'http://127.0.0.1:5180',
    trace: 'on-first-retry',
    ...devices['Desktop Chrome'],
  },
  webServer: {
    command: 'npm run dev',
    url: 'http://127.0.0.1:5180',
    reuseExistingServer: true,
    timeout: 120_000,
  },
})
