import { defineConfig } from "astro/config";
import react from "@astrojs/react";

export default defineConfig({
  output: "static",
  integrations: [react()],
  vite: {
    // Bundle Material UI for prerendering. Node cannot load its directory imports.
    environments: { prerender: { resolve: { noExternal: ["@material-ui/core", "@material-ui/icons"] } } },
  },
});
