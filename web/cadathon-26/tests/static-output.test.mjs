import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";
import { join } from "node:path";

const home = await readFile("dist/index.html", "utf8");
const exists = async (url) =>
  (await stat(join("dist", decodeURI(url)))).isFile();

test("home has the metadata, icons and one island", async () => {
  assert.match(
    home,
    /<title>UGAHacks CADathon \| Drive Design Forward<\/title>/,
  );
  assert.ok(
    home.includes(
      '<link rel="canonical" href="https://cadathon.ugahacks.com">',
    ),
  );
  assert.ok(
    home.includes(
      '<meta property="og:image" content="https://cadathon.ugahacks.com/opengraph-image.jpg">',
    ),
  );
  for (const file of ["/opengraph-image.jpg", "/icon.png", "/apple-icon.png"])
    assert.ok(await exists(file), file);
  for (const text of [
    "How much will the event cost?",
    "Register Now!",
    "Partners",
  ])
    assert.ok(home.includes(text), text);
  // The race track shares React context with every section, so the page is one island.
  assert.equal([...home.matchAll(/<astro-island\b/g)].length, 1);
  assert.ok(!home.includes("/_next/"));
});

test("robots.txt and sitemap.xml name the production origin", async () => {
  assert.equal(
    await readFile("dist/robots.txt", "utf8"),
    "User-Agent: *\nAllow: /\n\nHost: https://cadathon.ugahacks.com\nSitemap: https://cadathon.ugahacks.com/sitemap.xml\n",
  );
  assert.match(
    await readFile("dist/sitemap.xml", "utf8"),
    /<loc>https:\/\/cadathon\.ugahacks\.com<\/loc>/,
  );
});

test("the photo backdrop is preloaded and every resized image exists", async () => {
  assert.match(
    home,
    /<link rel="preload" as="image" fetchpriority="high" href="\/_img\/w1920q50\/_astro\/bg\.[\w-]+\.webp\.webp"/,
  );
  assert.match(home, /image-set\(url\(&quot;\/_img\/w1920q50\/_astro\/bg\./);
  const resized = new Set(home.match(/\/_img\/[^\s"&]+?\.webp(?=[\s"&])/g));
  assert.ok(resized.size > 10);
  for (const url of resized) assert.ok(await exists(url), url);
});

test("fonts are self-hosted and local assets exist", async () => {
  const urls = new Set();
  for (const match of home.matchAll(/(?:src|href)="(\/[^"?#]*)[^"\s]*"/g)) {
    if (!match[1].startsWith("//") && match[1] !== "/") urls.add(match[1]);
  }
  let css = "";
  for (const file of await readdir("dist/_astro")) {
    if (!file.endsWith(".css")) continue;
    const content = await readFile(join("dist/_astro", file), "utf8");
    css += content;
    for (const match of content.matchAll(/url\(["']?([^\s)"']+)["']?\)/g)) {
      if (!/^(?:data:|https?:|#)/.test(match[1]))
        urls.add(
          new URL(match[1], "https://artifact.test/_astro/style.css").pathname,
        );
    }
  }
  for (const family of [
    "Orbitron Variable",
    "Barlow Condensed",
    "Zalando Sans Expanded Variable",
    "Inter Variable",
  ])
    assert.ok(css.includes(family), family);
  for (const url of urls) assert.ok(await exists(url), url);
});

test("missing paths get the Next 404 page", async () => {
  const page = await readFile("dist/404.html", "utf8");
  assert.match(page, /<title>404: This page could not be found\.<\/title>/);
  assert.ok(page.includes('name="robots" content="noindex"'));
  assert.ok(page.includes('>404</h1><div style="display:inline-block">'));
  assert.ok(page.includes("This page could not be found.</h2>"));
});
