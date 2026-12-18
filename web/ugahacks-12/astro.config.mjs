import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import optimizeImages from "./optimize-images.mjs";

export default defineConfig({
  output: "static",
  // compiler turns on the React Compiler, as reactCompiler did in next.config.
  integrations: [react({ compiler: true }), optimizeImages()],
  vite: { plugins: [tailwindcss()] },
});
