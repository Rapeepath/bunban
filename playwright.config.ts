import { defineConfig, devices } from '@playwright/test'

// Runs against the production build (`npm run build` first) using the locally installed Chrome.
const port = Number(process.env.PW_PORT ?? 4175)
const baseURL = `http://localhost:${port}/`

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  workers: 2,
  reporter: [['list']],
  timeout: 45_000,
  use: {
    baseURL,
    trace: 'retain-on-failure',
    locale: 'th-TH',
    // Screens settle in their final state (the loom shows finished cloth) under axe and in screenshots
    reducedMotion: 'reduce',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], channel: 'chrome', viewport: { width: 1366, height: 900 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'], channel: 'chrome' } },
  ],
  webServer: {
    command: `npx vite preview --port ${port} --strictPort`,
    url: baseURL,
    reuseExistingServer: true,
    timeout: 60_000,
  },
})
