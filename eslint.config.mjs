import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import prettier from "eslint-config-prettier/flat";
import vitest from "@vitest/eslint-plugin";

const eslintConfig = defineConfig([
  ...nextVitals,
  {
    files: ["tests/**/*.js"],
    ...vitest.configs.recommended,
    rules: {
      ...vitest.configs.recommended.rules,
      // O Vitest aceita uma mensagem de erro como 2º argumento do expect.
      "vitest/valid-expect": ["error", { maxArgs: 2 }],
    },
  },
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
