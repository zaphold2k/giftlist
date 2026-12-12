import { defineConfig, globalIgnores } from "eslint/config";
import { fixupConfigRules } from "@eslint/compat";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  // ESLint 10 removed the deprecated `context.getFilename()` & co. that
  // eslint-plugin-react 7.x (pulled in by eslint-config-next) still calls,
  // which crashes on the first file. `fixupConfigRules` shims those APIs
  // back in. Remove it once eslint-config-next ships plugins that declare
  // `eslint@^10` as a supported peer.
  ...fixupConfigRules([...nextVitals, ...nextTs]),
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "coverage/**",
  ]),
]);

export default eslintConfig;
