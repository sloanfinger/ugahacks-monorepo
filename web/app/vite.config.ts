import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [
    // Must run before the React plugin. It writes src/routeTree.gen.ts.
    tanstackRouter({ target: "react", autoCodeSplitting: true }),
    react(),
    tailwindcss(),
  ],
  resolve: { alias: { "~": resolve(import.meta.dirname, "src") } },
  test: {
    environment: "jsdom",
    setupFiles: "./tests/setup.ts",
    // Without this, importing app.css?raw in a test gives an empty string.
    css: true,
  },
});
