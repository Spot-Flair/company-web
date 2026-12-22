import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // MUI recommends path imports (`@mui/material/Box`): much faster to compile than the barrel.
    rules: { "no-restricted-imports": ["error", { patterns: [{ regex: "^@mui/[^/]+$" }] }] },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Files copied into the separate Sanity Studio, which has its own tooling.
    "sanity-setup/**",
  ]),
]);

export default eslintConfig;
