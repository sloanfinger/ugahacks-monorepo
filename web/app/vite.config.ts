import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";
import { createStorybookTestProject } from "@devdogsuga/design-kit/vitest";
import { cn } from "cn/vite";

const cnTables = {
  content: ["src/**/*.{ts,tsx,mdx}"],
  css: "src/styles/app.css",
  out: "src/lib/cn-tables.ts",
};

export default defineConfig({
  plugins: [
    // Must run before the React plugin. It writes src/routeTree.gen.ts.
    tanstackRouter({ target: "react", autoCodeSplitting: true }),
    react(),
    tailwindcss(),
    cn(cnTables),
  ],
  resolve: {
    alias: [
      {
        find: /^cn$/,
        replacement: resolve(import.meta.dirname, "src/lib/cn.ts"),
      },
      { find: "~", replacement: resolve(import.meta.dirname, "src") },
    ],
  },
  test: {
    projects: [
      { extends: true, test: { name: "unit" } },
      // The stories, in Chromium. Run them with yarn test:stories.
      createStorybookTestProject({
        rootDir: import.meta.dirname,
        alias: {
          "~": resolve(import.meta.dirname, "src"),
          cn: resolve(import.meta.dirname, "src/lib/cn.ts"),
        },
        plugins: [cn(cnTables)],
      }),
    ],
    environment: "jsdom",
    setupFiles: "./tests/setup.ts",
    // Without this, importing app.css?raw in a test gives an empty string.
    css: true,
  },
});
