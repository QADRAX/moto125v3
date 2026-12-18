import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "node:path";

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
      // Always the invented sample, so tests match CI even with a local mirror.json.
      "@moto125/ui-fixtures-mirror": path.resolve(
        __dirname,
        "./fixtures/sampleMirror.ts",
      ),
    },
  },
});
