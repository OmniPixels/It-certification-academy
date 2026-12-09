import { defineConfig, devices } from "@playwright/test";

const port = 4173;
const python = process.platform === "win32" ? "python" : "python3";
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
    command: `${python} -m http.server ${port} --bind 127.0.0.1 --directory out`,
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: false,
  },
});
