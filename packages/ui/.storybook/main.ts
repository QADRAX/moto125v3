import type { StorybookConfig } from "@storybook/react-vite";
import { mergeConfig } from "vite";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { resolveFixturesMirror } from "../fixtures/resolveMirror.mjs";

const dirname = path.dirname(fileURLToPath(import.meta.url));
const packageRoot = path.resolve(dirname, "..");

const config: StorybookConfig = {
  stories: [
    {
      directory: "../src",
      files: "**/*.stories.@(ts|tsx)",
    },
  ],
  addons: ["@storybook/addon-essentials", "@storybook/addon-a11y"],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  async viteFinal(config) {
    return mergeConfig(config, {
      resolve: {
        alias: {
          "@moto125/ui": path.resolve(packageRoot, "src"),
          "@": path.resolve(packageRoot, "src"),
          "@moto125/ui-fixtures": path.resolve(packageRoot, "fixtures"),
          "@moto125/ui-fixtures-mirror": resolveFixturesMirror(packageRoot),
        },
      },
      server: {
        watch: {
          ignored: ["**/storybook-static/**"],
        },
      },
    });
  },
};

export default config;
