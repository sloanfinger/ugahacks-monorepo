import { SITE_URL } from "~/lib/site";

// The same text the Next robots.ts route produced.
export function GET() {
  return new Response(
    `User-Agent: *\nAllow: /\n\nHost: ${SITE_URL}\nSitemap: ${SITE_URL}/sitemap.xml\n`,
  );
}
