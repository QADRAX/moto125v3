import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { resolveFixturesMirror } from "./fixtures/resolveMirror.mjs";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: ["./src/__test__/setup.ts"],
    include: ["src/**/*.test.{ts,tsx}"],
    css: false,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@moto125/ui-fixtures": path.resolve(__dirname, "./fixtures"),
      "@moto125/ui-fixtures-mirror": resolveFixturesMirror(),
    },
  },
});
