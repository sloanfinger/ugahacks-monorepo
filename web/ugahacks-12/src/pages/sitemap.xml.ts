import { SITE_URL } from "~/lib/site";

// The same XML the Next sitemap.ts route produced. lastmod is the build time.
export function GET() {
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
<url>
<loc>${SITE_URL}</loc>
<lastmod>${new Date().toISOString()}</lastmod>
<changefreq>weekly</changefreq>
<priority>1</priority>
</url>
</urlset>
`);
}
