import { defineConfig, globalIgnores } from "eslint/config";
import reactHooks from "eslint-plugin-react-hooks";
import tseslint from "typescript-eslint";
import designKit from "@devdogsuga/design-kit/eslint";

export default defineConfig([
  globalIgnores(["dist/**", "src/routeTree.gen.ts"]),
  ...tseslint.configs.recommended,
  reactHooks.configs.flat.recommended,
  { ignores: ["storybook-static/**", "src/lib/cn-tables.ts"] },
  ...designKit({ rootDir: import.meta.dirname }),
]);
