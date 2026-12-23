import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

// Unit tests: `npm test`. Browser tests are separate (playwright.config.ts).
export default defineConfig({
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  test: {
    environment: "node",
    include: ["tests/unit/**/*.test.ts"],
    restoreMocks: true,
    unstubGlobals: true,
    env: { NEXT_PUBLIC_API_URL: "http://api.test/api/v1", INTERNAL_API_TOKEN: "test-internal-token" },
  },
});
