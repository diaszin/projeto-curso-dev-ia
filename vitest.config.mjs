import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.js"],
    globalSetup: ["tests/setup/server.js"],
    testTimeout: 30_000,
    hookTimeout: 60_000,
  },
});
