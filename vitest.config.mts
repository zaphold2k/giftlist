import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    environment: "node",
    globalSetup: "./tests/helpers/db.ts",
    // Tests share a single SQLite file for the whole run (see
    // tests/helpers/db.ts); running test files in parallel would multiply
    // write contention beyond what withRetry() is meant to absorb.
    fileParallelism: false,
    coverage: {
      provider: "v8",
      reporter: ["text", "json-summary", "lcov"],
      include: ["lib/**", "app/**/actions.ts"],
      exclude: ["app/generated/**"],
    },
  },
});
