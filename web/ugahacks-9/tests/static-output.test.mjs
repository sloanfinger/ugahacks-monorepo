import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat, readdir } from 'node:fs/promises';
import { join } from 'node:path';

const routes = ['/', '/about', '/faq', '/team', '/sponsors'];
const pages = new Map(await Promise.all(routes.map(async route => [route, await readFile(join('dist', route, 'index.html'), 'utf8')])));

test('all five routes contain prerendered content, metadata, and working navigation', () => {
  for (const [route, html] of pages) {
    assert.match(html, /<title>UGAHacks 9<\/title>/);
    assert.match(html, /name="description" content="UGAHacks 9 - UGA/);
    assert.match(html, /rel="icon" href="\/icons\/favicon.ico"/);
    const canonical = html.match(/rel="canonical" href="([^"]+)"/);
    assert.ok(canonical, route);
    assert.equal(new URL(canonical[1]).pathname, route);
    for (const href of routes) assert.ok(html.includes(`href="${href}"`), `${route}: ${href}`);
    assert.ok(!html.includes('/_next/'));
    if (route !== '/') assert.match(html, new RegExp(`href="${route}" aria-current="page"`));
  }
  assert.ok(pages.get('/').includes('href="https://mybyte.ugahacks.com/"'));
  assert.ok(pages.get('/').includes('href="https://ugahacks.com/#team"'));
  assert.ok(pages.get('/about').includes('epic 48-hour programming sleepover'));
  assert.ok(pages.get('/team').includes('Banibe Ebegbodi'));
  assert.ok(pages.get('/team').includes('Alex Teal'));
  assert.equal([...pages.get('/team').matchAll(/src="\/pfp\//g)].length, 34);
  assert.ok(pages.get('/sponsors').includes('href="/UGAHacks9SponsorshipPacket.pdf"'));
  assert.ok(pages.get('/sponsors').includes('President'));
});

test('FAQ has all ten questions and answers before hydration and one interactive island', () => {
  const html = pages.get('/faq');
  assert.match(html, /<astro-island\b[^>]*component-export="default"[^>]*client="load"/);
  assert.equal([...html.matchAll(/aria-expanded="false"/g)].length, 10);
  assert.equal([...html.matchAll(/role="region"/g)].length, 10);
  assert.ok(html.includes('Miller Learning Center on the University of Georgia campus.'));
  assert.ok(html.includes('You can have up to 4 members.'));
  assert.ok(html.includes('hello@ugahacks.com!'));
  for (const [route, content] of pages) if (route !== '/faq') assert.ok(!content.includes('<astro-island'), route);
});

test('every local image, link, script, stylesheet, and CSS asset exists in the artifact', async () => {
  const urls = new Set();
  for (const html of pages.values()) {
    for (const match of html.matchAll(/(?:src|href)="(\/[^"?#]*)[^"\s]*"/g)) {
      if (!match[1].startsWith('//') && !routes.includes(match[1])) urls.add(match[1]);
    }
  }
  const files = await readdir('dist/_astro');
  const cssFiles = files.filter(file => file.endsWith('.css'));
  assert.ok(cssFiles.length > 0);
  let css = [...pages.values()].flatMap(html => [...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/g)].map(match => match[1])).join('\n');
  for (const file of cssFiles) {
    css += await readFile(join('dist/_astro', file), 'utf8');
  }
  for (const match of css.matchAll(/url\(["']?([^\s)"']+)["']?\)/g)) {
    if (!/^(?:data:|https?:|#)/.test(match[1])) urls.add(new URL(match[1], 'https://artifact.test/_astro/style.css').pathname);
  }
  assert.ok(!css.includes('fonts.googleapis.com'));
  assert.match(css, /Poppins/);
  assert.match(css, /Action%20Comics%20Black\.ttf/);
  for (const url of urls) assert.ok((await stat(join('dist', decodeURIComponent(url)))).isFile(), url);
  assert.ok((await stat('dist/UGAHacks9SponsorshipPacket.pdf')).size > 1000);
});

test('missing paths get the Next 404 page', async () => {
  const page = await readFile('dist/404.html', 'utf8');
  assert.match(page, /<title>404: This page could not be found\.?<\/title>/);
  assert.ok(page.includes('>404</h1><div style="display:inline-block">'));
  assert.ok(page.includes('This page could not be found.</h2>'));
});
