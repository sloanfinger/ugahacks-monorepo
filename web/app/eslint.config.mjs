import { defineConfig, globalIgnores } from "eslint/config";
import reactHooks from "eslint-plugin-react-hooks";
import tseslint from "typescript-eslint";

export default defineConfig([
  globalIgnores(["dist/**", "src/routeTree.gen.ts"]),
  ...tseslint.configs.recommended,
  reactHooks.configs.flat.recommended,
  {
    rules: {
      "no-restricted-imports": [
        "error",
        {
          name: "cn",
          message:
            "The shadcn CLI writes this import. Use ~/lib/cn, which knows the names in app.css.",
        },
      ],
    },
  },
]);
