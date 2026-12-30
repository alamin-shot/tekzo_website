import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { defineConfig, devices } from "@playwright/test";

// Browser tests: `npm run test:e2e`. They start the shop on port 3100 against a
// fake API on port 4100, so no real order, login or message is ever sent.
const SHOP = "http://localhost:3100";
const FAKE_API = "http://localhost:4100";
// Next.js keeps API answers between runs; a new address per fixture version
// makes it forget the old ones.
const fixtures = ["fixtures", "flashSale", "newArrivals", "featured", "usedDevices"].map((name) => readFileSync(`tests/e2e/fake-api/${name}.mjs`, "utf8")).join("");
const version = createHash("sha1").update(fixtures).digest("hex").slice(0, 8);

export default defineConfig({
  testDir: "tests/e2e",
  outputDir: "node_modules/.cache/playwright",
  workers: 1, // the tests share one fake API
  timeout: 60_000,
  expect: { timeout: 20_000 }, // the dev server compiles each page on its first visit
  reporter: "list",
  use: { ...devices["Desktop Chrome"], channel: "chrome", baseURL: SHOP, trace: "retain-on-failure" },
  webServer: [
    { command: "node tests/e2e/fake-api/server.mjs", url: `${FAKE_API}/__calls`, reuseExistingServer: false },
    {
      command: "npm run dev -- -p 3100",
      url: `${SHOP}/login`,
      timeout: 120_000,
      reuseExistingServer: false,
      env: {
        NEXT_PUBLIC_API_URL: `${FAKE_API}/${version}/api/v1`,
        NEXT_PUBLIC_URL: SHOP,
        NEXT_PUBLIC_GTM_ID: "GTM-TEST", // not a real container, and support.ts blocks the request
        INTERNAL_API_TOKEN: "test-internal-token",
        REVALIDATION_SECRET: "test-revalidation-secret",
      },
    },
  ],
});
