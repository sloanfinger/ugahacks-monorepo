import { defineConfig } from "astro/config";
import react from "@astrojs/react";

export default defineConfig({
  output: "static",
  integrations: [react()],
  vite: {
    // Bundle these for prerendering. Node cannot load their extensionless and
    // directory imports, and it would hand Particles over as a CommonJS module object.
    environments: { prerender: { resolve: { noExternal: ["react-icons", /tsparticles/] } } },
  },
});
