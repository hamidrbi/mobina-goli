import { defineConfig, devices } from "@playwright/test";
import { existsSync } from "node:fs";
const chrome = process.env.QA_EDGE
  ? "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
  : "C:/Program Files/Google/Chrome/Application/chrome.exe";
export default defineConfig({
  testDir: "tests",
  testMatch: "**/*.spec.ts",
  timeout: 60000,
  workers: 2,
  use: {
    baseURL: (process.env.QA_SITE || "http://127.0.0.1:3187/").replace(
      /\/?$/,
      "/",
    ),
    actionTimeout: 13000,
    trace: "retain-on-failure",
    reducedMotion: "reduce",
  },
  projects: [
    {
      name: "desktop",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1440, height: 950 },
        launchOptions: {
          executablePath: existsSync(chrome) ? chrome : undefined,
          args: ["--enable-webgl", "--enable-unsafe-swiftshader"],
        },
      },
    },
    { name: "iphone-13", use: { ...devices["iPhone 13"] } },
  ],
});
