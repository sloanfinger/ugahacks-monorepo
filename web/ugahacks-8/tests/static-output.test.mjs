import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';

const home = await readFile('dist/index.html', 'utf8');

// Next.js served every module under pages/components as a page. Keep the same URLs.
const componentRoutes = [
  'About', 'About/About', 'FAQ', 'FAQ/FAQ', 'FAQ/CovidFAQ', 'FAQ/Questions',
  'Footer', 'Footer/Footer', 'Header', 'Header/Header', 'Hero', 'Hero/Hero',
  'Schedule', 'Schedule/Schedule', 'Schedule/Day', 'Splash', 'Splash/Splash',
  'Sponsors', 'Sponsors/Sponsors', 'Sponsors/SponsorLogo', 'Tracks', 'Tracks/Tracks',
];
const componentPages = new Map(await Promise.all(componentRoutes.map(async route => [route, await readFile(`dist/components/${route}/index.html`, 'utf8')])));

test('home has the original metadata and prerenders every section', () => {
  assert.match(home, /<title>UGAHacks 8<\/title>/);
  assert.match(home, /name="description" content="UGAHacks 8 Event Site - Create your own adventure! February 3 - 5, 2023"/);
  assert.match(home, /name="viewport" content="width=device-width"/);
  assert.match(home, /rel="icon" href="\/icons\/byteGoggleDown.png"/);
  assert.match(home, /<html lang="en" class="scroll-smooth">/);
  assert.equal(new URL(home.match(/rel="canonical" href="([^"]+)"/)[1]).href, 'https://8.ugahacks.com/');
  for (const id of ['HEADER', 'Hero', 'About', 'FAQ', 'sponsors']) assert.ok(home.includes(`id="${id}"`), id);
  for (const text of ['Create your own adventure.', 'epic 48-hour', 'Registration Closed', 'BlackRock', 'TSYS', 'MLC Building on UGA Campus!', 'Where will it be held this year?']) assert.ok(home.includes(text), text);
  for (const href of ['/#FAQ', '/sponsorship-packet-8', 'https://github.com/ugahacks/ugahacks-8/issues/new']) assert.ok(home.includes(`href="${href}"`), href);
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
    assert.match(html, /<title>UGAHacks 8<\/title>/, route);
    assert.match(html, /client="load"/, route);
    assert.equal(new URL(html.match(/rel="canonical" href="([^"]+)"/)[1]).pathname, `/components/${route}`, route);
  }
  assert.ok(componentPages.get('Hero').includes('Registration Closed'));
  assert.ok(!componentPages.get('About').includes('Registration Closed'));
});

test('Material UI class names start fresh on every page', () => {
  // The browser numbers these from 1 on each page load, so the prerendered HTML must too.
  for (const route of ['Splash', 'Splash/Splash']) {
    const first = componentPages.get(route).match(/\bjss(\d+)\b/);
    assert.ok(first, route);
    assert.equal(first[1], '1', route);
  }
});

test('the Bootstrap !important flex rules survive the build', async () => {
  let css = '';
  for (const file of await readdir('dist/_astro')) if (file.endsWith('.css')) css += await readFile(join('dist/_astro', file), 'utf8');
  assert.match(css, /\.flex-row\s*\{[^}]*flex-direction:\s*row\s*!important/);
});

// The live site links this image, but the file was never added to the site.
const knownMissing = ['/icons/TracksImages/images/winnerbyte-01.png'];

test('the sample API is static JSON and local assets exist', async () => {
  assert.deepEqual(JSON.parse(await readFile('dist/api/hello', 'utf8')), { name: 'John Doe' });
  const urls = new Set();
  for (const html of [home, ...componentPages.values()]) {
    for (const match of html.matchAll(/(?:src|href)="(\/[^"?#]*)[^"\s]*"/g)) {
      if (!match[1].startsWith('//') && !['/', '/sponsorship-packet-8', '/recap-7', '/pre-register-8'].includes(match[1])) urls.add(match[1]);
    }
  }
  for (const url of urls) if (!knownMissing.includes(url)) assert.ok((await stat(join('dist', decodeURIComponent(url)))).isFile(), url);
});

test('missing paths get the Next 404 page', async () => {
  const page = await readFile('dist/404.html', 'utf8');
  assert.match(page, /<title>404: This page could not be found<\/title>/);
  assert.ok(page.includes('>404</h1><div'));
  assert.ok(page.includes('This page could not be found.</h2>'));
  assert.ok(page.includes('<style>body { margin: 0 }</style>'));
});
