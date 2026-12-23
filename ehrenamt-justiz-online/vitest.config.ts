import { fileURLToPath } from "node:url";

import { defineConfig, mergeConfig, configDefaults } from "vitest/config";

import viteConfig from "./vite.config.ts";

export default defineConfig((configEnv) =>
  mergeConfig(
    viteConfig(configEnv),
    defineConfig({
      test: {
        environment: "jsdom",
        root: fileURLToPath(new URL("./", import.meta.url)),
        server: {
          deps: {
            inline: ["vuetify"],
          },
        },
        fsModuleCache: true,
        exclude: [...configDefaults.exclude, 'test/e2e/**'],
      },
    })
  )
);
