import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // The App Router root layout loads these fonts for every route. The rule
    // only recognizes the legacy Pages Router document convention.
    rules: { "@next/next/no-page-custom-font": "off" },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    ".taste-skill/**",
    "public/js/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
