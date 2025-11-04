import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/test/setup.ts",
    css: true,
    env: {
      VITE_USE_MOCK_DATA: "true",
    },
    exclude: ["**/node_modules/**", "**/dist/**", "tests/e2e/**", "test-results/**"],
  },
});
