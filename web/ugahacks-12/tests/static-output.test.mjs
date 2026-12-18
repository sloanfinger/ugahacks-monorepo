import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";
import { join } from "node:path";

const home = await readFile("dist/index.html", "utf8");
const exists = async (url) =>
  (await stat(join("dist", decodeURI(url)))).isFile();

test("home has the sections, metadata and islands", () => {
  for (const id of ["top", "about", "tracks", "faq", "team"])
    assert.ok(home.includes(`id="${id}"`), id);
  assert.match(home, /<title>UGAHacks 12<\/title>/);
  assert.ok(
    home.includes('<link rel="canonical" href="https://12.ugahacks.com">'),
  );
  assert.ok(home.includes('aria-label="Register for UGAHacks 12"'));
  // Navbar, RecapVideo, FilingCabinet and FAQ hydrate, like the Next client components.
  assert.equal([...home.matchAll(/<astro-island\b/g)].length, 4);
  assert.ok(!home.includes("/_next/"));
});

test("robots.txt and sitemap.xml name the production origin", async () => {
  assert.equal(
    await readFile("dist/robots.txt", "utf8"),
    "User-Agent: *\nAllow: /\n\nHost: https://12.ugahacks.com\nSitemap: https://12.ugahacks.com/sitemap.xml\n",
  );
  assert.match(
    await readFile("dist/sitemap.xml", "utf8"),
    /<loc>https:\/\/12\.ugahacks\.com<\/loc>/,
  );
});

test("images keep the Next markup and every resized file exists", async () => {
  assert.match(
    home,
    /<link rel="preload" as="image" imagesrcset="\/_img\/w640q75\/hero-foreground\.png\.webp 640w,/,
  );
  assert.ok(home.includes('data-nimg="fill"'));
  assert.ok(
    home.includes(
      'style="position:absolute;height:100%;width:100%;left:0;top:0;right:0;bottom:0;color:transparent"',
    ),
  );
  const resized = new Set(home.match(/\/_img\/[^\s"]+?\.webp/g));
  assert.ok(resized.size > 50);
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
  assert.match(css, /Courier Prime/);
  assert.match(css, /Oswald/);
  assert.ok(await exists("/Hero-background.png"));
  for (const url of urls) assert.ok(await exists(url), url);
});

test("missing paths get the Next 404 page", async () => {
  const page = await readFile("dist/404.html", "utf8");
  assert.match(page, /<title>404: This page could not be found\.<\/title>/);
  assert.ok(page.includes('name="robots" content="noindex"'));
  assert.ok(page.includes('>404</h1><div style="display:inline-block">'));
  assert.ok(page.includes("This page could not be found.</h2>"));
});
