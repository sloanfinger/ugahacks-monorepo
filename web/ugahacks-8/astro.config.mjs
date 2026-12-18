import { defineConfig } from "astro/config";
import react from "@astrojs/react";

export default defineConfig({
  output: "static",
  integrations: [react()],
  vite: {
    // Bootstrap and Tailwind both define .flex-row, and only Bootstrap's uses
    // !important. The CSS minifier merges the two rules and drops the
    // !important one, which changes the header layout. Ship the CSS unminified.
    build: { cssMinify: false },
    // Bundle these for prerendering. Node cannot load Material UI 4 directory
    // imports or the react-icons subpath modules as ES modules.
    environments: { prerender: { resolve: { noExternal: ["@material-ui/core", "@material-ui/icons", "react-icons"] } } },
  },
});
