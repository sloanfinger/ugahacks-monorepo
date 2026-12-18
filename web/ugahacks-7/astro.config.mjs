import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";
import react from "@astrojs/react";

export default defineConfig({
  output: "static",
  integrations: [react()],
  vite: {
    resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
    // 98.css has an "@media (not(hover))" block that browsers never match.
    // The minifier rejects it, so let the minifier drop it instead.
    css: { lightningcss: { errorRecovery: true } },
  },
});
