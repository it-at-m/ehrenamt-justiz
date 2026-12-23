import { fileURLToPath, URL } from "node:url";

import jsEslintConfig from "@eslint/js";
import vueI18nEslintConfig from "@intlify/eslint-plugin-vue-i18n";
import {
  defineConfigWithVueTs,
  vueTsConfigs,
} from "@vue/eslint-config-typescript";
import { ESLint } from "eslint";
import skipFormatting from "eslint-config-prettier/flat";
import vueEslintConfig from "eslint-plugin-vue";
import { includeIgnoreFile } from "eslint/config";

import requireDataTestConfig from "./eslint-require-data-test-plugin";

const prettierIgnorePath = fileURLToPath(
  new URL(".prettierignore", import.meta.url)
);

export default defineConfigWithVueTs(
  ESLint.defaultConfig,
  jsEslintConfig.configs.recommended,
  vueEslintConfig.configs["flat/recommended-error"],
  vueTsConfigs.strict,
  vueTsConfigs.stylistic,
  // @ts-expect-error: TS2345 — plugin not providing correct ConfigInput type
  ...vueI18nEslintConfig.configs.recommended,
  requireDataTestConfig.configs["flat/muc-patternlab-vue"],
  skipFormatting,
  {
    ignores: ["dist", "target", "node_modules", "env.d.ts"],
  },
  {
    linterOptions: {
      reportUnusedDisableDirectives: "error",
      reportUnusedInlineConfigs: "error",
    },
    rules: {
      "no-console": ["error", { allow: ["debug"] }],
      "vue/component-name-in-template-casing": [
        "error",
        "kebab-case",
        { registeredComponentsOnly: false },
      ],
      "vue/html-self-closing": [
        "error",
        {
          html: {
            void: "any",
          },
        },
      ],
      "vue/attributes-order": [
        "error",
        {
          alphabetical: true,
          ignoreVBindObject: true,
        },
      ],
      // Enforce i18n best practices manually as no stylistic ruleset exists yet
      "@intlify/vue-i18n/key-format-style": ["error"], // enforce camelCase for message keys
      "@intlify/vue-i18n/no-duplicate-keys-in-locale": ["error"],
      "@intlify/vue-i18n/no-missing-keys-in-other-locales": ["error"],
      "@intlify/vue-i18n/no-unknown-locale": ["error"],
      "@intlify/vue-i18n/no-unused-keys": [
        "error",
        {
          src: "./src",
          extensions: [".ts", ".vue"],
          ignores: [
            // These keys are used in EhrenamtJustizOnlineService.ts dynamically and cannot be detected by static analysis:
            "ehrenamtJustizOnlineService.fehlermeldungen.default",
            "ehrenamtJustizOnlineService.fehlermeldungen.http404",
            "ehrenamtJustizOnlineService.fehlermeldungen.http409",
            "ehrenamtJustizOnlineService.fehlermeldungen.http500",
            "ehrenamtJustizOnlineService.fehlermeldungen.fehlerBeiMethodeGetAktiveKonfiguration",
            "ehrenamtJustizOnlineService.fehlermeldungen.fehlerBeiMethodeBewerbungSpeichern",
          ],
        },
      ],
      "vue/no-v-html": "off",
    },
    settings: {
      "vue-i18n": {
        localeDir: "./src/locales/*.json",
        messageSyntaxVersion: "^11.0.0",
      },
    },
  },
  includeIgnoreFile(prettierIgnorePath, {
    gitignoreResolution: true,
  })
);
