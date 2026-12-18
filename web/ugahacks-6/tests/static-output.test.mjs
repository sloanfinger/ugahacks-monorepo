import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';

const home = await readFile('dist/index.html', 'utf8');

// Next.js served every module under pages/components as a page. Keep the same URLs.
const componentRoutes = [
  'About', 'About/About', 'FAQ', 'FAQ/FAQ', 'FAQ/CovidFAQ', 'FAQ/Questions',
  'Footer', 'Footer/Footer', 'HallOfFame', 'HallOfFame/HallOfFame', 'HallOfFame/MediaCard',
  'Schedule', 'Schedule/Schedule', 'Schedule/Day', 'Splash', 'Splash/Splash',
  'Sponsors', 'Sponsors/Sponsors', 'Sponsors/SponsorLogo', 'Tracks', 'Tracks/Tracks',
];
const componentPages = new Map(await Promise.all(componentRoutes.map(async route => [route, await readFile(`dist/components/${route}/index.html`, 'utf8')])));

test('home has the original metadata and prerenders every section', () => {
  assert.match(home, /<title>UGAHacks 6<\/title>/);
  assert.match(home, /name="description" content="UGAHacks 6 Event Site/);
  assert.match(home, /name="viewport" content="width=device-width"/);
  assert.match(home, /rel="icon" href="\/icons\/favicon.ico"/);
  const canonical = home.match(/rel="canonical" href="([^"]+)"/);
  assert.ok(canonical);
  assert.equal(new URL(canonical[1]).href, 'https://6.ugahacks.com/');
  for (const content of ['BOOT UP YOUR DREAMS.', 'February 5-7, 2021', 'Reading Buddy', 'InvenTrack', 'Brandon Yau', '48-hour', 'Opening Ceremony', 'Where will it be held this year?']) assert.ok(home.includes(content), content);
  for (const href of ['/recap', '/sponsorship-packet', 'https://www.ncr.com/', 'https://github.com/ugahacks/ugahacks-6/issues/new']) assert.ok(home.includes(`href="${href}"`), href);
  assert.equal([...home.matchAll(/<astro-island\b/g)].length, 1);
  assert.ok(!home.includes('/_next/'));
});

test('every original component URL is prerendered and hydrated', async () => {
  async function builtRoutes(dir, prefix = '') {
    const routes = [];
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) routes.push(...await builtRoutes(join(dir, entry.name), `${prefix}${entry.name}/`));
      else if (entry.name === 'index.html') routes.push(prefix.slice(0, -1));
    }
    return routes;
  }
  assert.deepEqual((await builtRoutes('dist/components')).sort(), [...componentRoutes].sort());
  for (const [route, html] of componentPages) {
    assert.match(html, /<title>UGAHacks 6<\/title>/, route);
    assert.match(html, /client="load"/, route);
    assert.equal(new URL(html.match(/rel="canonical" href="([^"]+)"/)[1]).pathname, `/components/${route}`, route);
  }
  assert.ok(componentPages.get('Splash').includes('BOOT UP YOUR DREAMS.'));
  assert.ok(componentPages.get('FAQ/CovidFAQ').includes('Will masks be required at UGAHacks 6?'));
  assert.ok(!componentPages.get('About').includes('BOOT UP YOUR DREAMS.'));
});

test('Material UI class names start fresh on every page', () => {
  // The browser numbers these from 1 on each page load, so the prerendered HTML must too.
  for (const html of [home, componentPages.get('Splash'), componentPages.get('HallOfFame')]) {
    const first = html.match(/\bjss(\d+)\b/);
    assert.ok(first);
    assert.equal(first[1], '1');
  }
});

test('the sample API is static JSON and local assets exist', async () => {
  assert.deepEqual(JSON.parse(await readFile('dist/api/hello', 'utf8')), { name: 'John Doe' });
  const urls = new Set();
  for (const html of [home, ...componentPages.values()]) {
    for (const match of html.matchAll(/(?:src|href)="(\/[^"?#]*)[^"\s]*"/g)) {
      if (!match[1].startsWith('//') && !['/', '/recap', '/sponsorship-packet'].includes(match[1])) urls.add(match[1]);
    }
  }
  for (const file of await readdir('dist/_astro')) {
    if (!file.endsWith('.css')) continue;
    const css = await readFile(join('dist/_astro', file), 'utf8');
    for (const match of css.matchAll(/url\(["']?([^\s)"']+)["']?\)/g)) {
      if (!/^(?:data:|https?:|#)/.test(match[1])) urls.add(new URL(match[1], 'https://artifact.test/_astro/style.css').pathname);
    }
  }
  for (const url of urls) assert.ok((await stat(join('dist', decodeURIComponent(url)))).isFile(), url);
});

test('missing paths get the Next 404 page', async () => {
  const page = await readFile('dist/404.html', 'utf8');
  assert.match(page, /<title>404: This page could not be found<\/title>/);
  assert.ok(page.includes('>404</h1><div'));
  assert.ok(page.includes('This page could not be found.</h2>'));
  assert.ok(page.includes('<style>body { margin: 0 }</style>'));
});
