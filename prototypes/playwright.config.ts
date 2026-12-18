import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests",
  workers: 3,
  timeout: 90000,
  use: {
    baseURL: "http://127.0.0.1:5198",
    reducedMotion: "reduce",
    launchOptions: { executablePath: process.env.CHROMIUM },
  },
  webServer: {
    command: "yarn preview --host 127.0.0.1 --port 5198 --strictPort",
    wait: { stdout: /Local:.*5198/ },
  },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 960 } } },
    {
      name: "mobile",
      use: {
        viewport: { width: 390, height: 844 },
        hasTouch: true,
        isMobile: true,
      },
    },
  ],
});
