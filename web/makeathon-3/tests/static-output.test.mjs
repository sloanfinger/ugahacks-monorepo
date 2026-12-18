import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';

const home = await readFile('dist/index.html', 'utf8');

test('home has the original metadata and content', () => {
  assert.match(home, /<title>Makeathon III<\/title>/);
  assert.ok(home.includes("hosted by the University of Georgia"));
  assert.match(home, /name="viewport" content="width=device-width, initial-scale=1"/);
  assert.match(home, /rel="icon" href="\/favicon.ico"/);
  for (const text of ['Monday, Nov 11 - Bridge', 'Friday, Nov 15 - 3D Printing', 'How much will the event cost?', 'Who do I reach out to if I have more questions?']) assert.ok(home.includes(text), text);
  for (const href of ['/', '/schedule', '/faq', '/hackathon', 'https://ugahacks.com/']) assert.ok(home.includes(`href="${href}"`), href);
  // Only the FAQ hydrates. Its dropdowns open on click.
  assert.equal([...home.matchAll(/<astro-island\b/g)].length, 1);
  assert.ok(!home.includes('/_next/'));
});

test('images keep the markup Next gave them', () => {
  assert.ok(home.includes('data-nimg="fill"'));
  assert.ok(home.includes('position:absolute;height:100%;width:100%;left:0;top:0;right:0;bottom:0;object-fit:contain;color:transparent'));
  assert.match(home, /<img alt="Landing Page image" loading="lazy" width="1920" height="1080" decoding="async" data-nimg="1" style="color:transparent" src="\/LandingPage.svg"\/?>/);
});

test('fonts are self-hosted and local assets exist', async () => {
  const urls = new Set();
  for (const match of home.matchAll(/(?:src|href)="(\/[^"?#]*)[^"\s]*"/g)) {
    if (!match[1].startsWith('//') && !['/', '/schedule', '/faq', '/hackathon'].includes(match[1])) urls.add(match[1]);
  }
  let css = '';
  for (const file of await readdir('dist/_astro')) {
    if (!file.endsWith('.css')) continue;
    const content = await readFile(join('dist/_astro', file), 'utf8');
    css += content;
    for (const match of content.matchAll(/url\(["']?([^\s)"']+)["']?\)/g)) {
      if (!/^(?:data:|https?:|#)/.test(match[1])) urls.add(new URL(match[1], 'https://artifact.test/_astro/style.css').pathname);
    }
  }
  assert.match(css, /Inter Variable/);
  for (const url of urls) assert.ok((await stat(join('dist', decodeURIComponent(url)))).isFile(), url);
});

test('missing paths get the Next 404 page', async () => {
  const page = await readFile('dist/404.html', 'utf8');
  assert.match(page, /<title>404: This page could not be found\.<\/title>/);
  assert.ok(page.includes('name="robots" content="noindex"'));
  assert.ok(page.includes('>404</h1><div style="display:inline-block">'));
  assert.ok(page.includes('This page could not be found.</h2>'));
});
