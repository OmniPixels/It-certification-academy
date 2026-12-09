import { defineConfig, devices } from "@playwright/test";

const port = Number(process.env.ACADEMY_TEST_PORT ?? 4173);
export default defineConfig({
  testDir: "tests",
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    launchOptions: { executablePath: process.env.ACADEMY_CHROMIUM || undefined },
  },
  projects: [
    { name: "Chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "Mobile Chromium", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: `node scripts/serve-export.mjs ${port}`,
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: false,
  },
});
