import type { NextConfig } from "next";

const nextConfig = {
  // Static export to out/, served by Firebase Hosting. GitHub Pages injected
  // these two settings at build time before the move into the monorepo.
  output: "export",
  images: { unoptimized: true },
} satisfies NextConfig;

export default nextConfig;
