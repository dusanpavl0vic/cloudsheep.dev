import { defineConfig, devices } from '@playwright/test'

/** Lokalno instalirani Chrome (uvek sa praznim profilom), u CI-ju Playwright-ov Chromium. */
const channel = process.env.CI ? undefined : 'chrome'

const PORT = 4300

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? 'github' : 'list',
  use: { baseURL: `http://localhost:${PORT}`, channel, trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  // Testira se ono što ide na produkciju: `pnpm build` mora da prođe pre toga.
  webServer: {
    command: 'node scripts/serve.mjs',
    env: { PORT: String(PORT) },
    url: `http://localhost:${PORT}/api/health`,
    reuseExistingServer: false,
  },
})
