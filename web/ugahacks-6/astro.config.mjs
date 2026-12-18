import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";
import react from "@astrojs/react";

export default defineConfig({
  output: "static",
  integrations: [react()],
  vite: {
    resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
    // Bundle these for prerendering. Node cannot load Material UI 4 directory imports,
    // and it would hand the carousel component over as a CommonJS module object.
    environments: { prerender: { resolve: { noExternal: ["@material-ui/core", "@material-ui/icons", "react-alice-carousel"] } } },
  },
});
