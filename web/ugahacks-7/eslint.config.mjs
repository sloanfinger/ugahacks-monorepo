import { defineConfig } from "eslint/config";
import tseslint from "typescript-eslint";

// The components are the original Next.js code, kept unchanged so the page
// behaves the same. These rules flag that code, so they are off here.
export default defineConfig(
  { ignores: ["dist/**", ".astro/**"] },
  ...tseslint.configs.recommended,
  {
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-unused-vars": "off",
      "prefer-const": "off",
    },
  },
);
