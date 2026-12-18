import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { resolve, dirname, join, relative } from 'node:path';

const dist = resolve('dist');
const home = await readFile(join(dist, 'index.html'), 'utf8');
const content = home.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');

async function files(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  return (await Promise.all(entries.map(entry => entry.isDirectory() ? files(join(directory, entry.name)) : join(directory, entry.name)))).flat();
}

async function assetExists(reference, from = join(dist, 'index.html')) {
  if (/^(?:data:|https?:|#|\/\/)/.test(reference)) return;
  const path = decodeURIComponent(reference.replace(/&amp;/g, '&').split(/[?#]/)[0]);
  const target = path.startsWith('/') ? join(dist, path) : resolve(dirname(from), path);
  assert.ok(target.startsWith(`${dist}/`), reference);
  assert.ok((await stat(target)).isFile(), reference);
}

test('the single real page renders event content before hydration', async () => {
  assert.deepEqual((await files(dist)).filter(file => file.endsWith('.html')).map(file => file.slice(dist.length)).sort(), ['/404.html', '/index.html']);
  for (const id of ['hero', 'about', 'tracks', 'sponsor-tracks', 'schedule', 'faq', 'team', 'sponsors', 'contact']) assert.ok(home.includes(`id="${id}"`), id);
  for (const phrase of ['February 6-8, 2026', 'UGA Miller Learning Center', 'Best First Time Hacker', 'Most Magical Award', 'Inventory Health Monitor', 'Where will it be held this year?', 'Currently we do not provide travel reimbursements.', 'Opening Ceremony', 'Painting Workshop', 'Closing Ceremony']) assert.ok(content.includes(phrase), phrase);
  assert.equal((home.match(/card - showing title/g) ?? []).length, 8);
  assert.equal((home.match(/MuiAccordionSummary-root/g) ?? []).length >= 9, true);
  assert.ok(!home.includes('/_next/'));
});

test('metadata, existing robots policy, and external destinations survive', async () => {
  assert.match(home, /<title>UGAHacks 11<\/title>/);
  assert.ok(home.includes('Welcome to UGAHacks 11 aka the best place ever!'));
  const canonical = new URL(home.match(/rel="canonical" href="([^"]+)"/)[1]);
  assert.equal(canonical.pathname, '/');
  assert.equal(canonical.origin, 'https://11.ugahacks.com');
  assert.match(await readFile(join(dist, 'robots.txt'), 'utf8'), /Disallow: \//);
  for (const destination of ['https://11.wrapped.ugahacks.com', 'https://ugahacks.com/#team', 'https://drive.google.com/file/d/1Z2wJ8JBNY99TbEUve9kWX_e6I-flhKX4/view?usp=sharing']) assert.ok(home.includes(destination), destination);
});

test('images, backgrounds, bundled fonts, scripts, and the calendar resolve on static hosting', async () => {
  const references = [...home.matchAll(/(?:src|href|component-url|renderer-url)="([^"<>]+)"/g)].map(match => match[1]);
  for (const reference of references) await assetExists(reference);
  for (const match of home.matchAll(/url\((?:&quot;|&#x27;|'|")?([^)'"&]+)(?:&quot;|&#x27;|'|")?\)/g)) await assetExists(match[1]);
  const cssFiles = (await files(dist)).filter(file => file.endsWith('.css'));
  assert.ok(cssFiles.length > 0);
  let fonts = 0;
  for (const file of cssFiles) {
    const css = await readFile(file, 'utf8');
    assert.ok(!css.includes('fonts.googleapis.com'));
    for (const match of css.matchAll(/url\(["']?([^)'"\s]+)["']?\)/g)) {
      await assetExists(match[1], file);
      if (/\.woff2?(?:[?#]|$)/.test(match[1])) fonts++;
    }
  }
  assert.ok(fonts >= 4, 'self-hosted typefaces');
  assert.ok(home.includes('href="/UGAHacks_2026_Schedule.ics"'));
  assert.match(await readFile(join(dist, 'UGAHacks_2026_Schedule.ics'), 'utf8'), /BEGIN:VCALENDAR/);
  assert.ok((home.match(/<astro-island\b/g) ?? []).length >= 4, 'menu, track, FAQ, and cursor islands');
});


test('every migrated public asset is emitted at its original URL', async () => {
  const publicDirectory = resolve('public');
  for (const file of await files(publicDirectory)) {
    await assetExists(`/${relative(publicDirectory, file)}`);
  }
});

test('missing paths get the Next 404 page', async () => {
  const page = await readFile('dist/404.html', 'utf8');
  assert.match(page, /<title>404: This page could not be found\.?<\/title>/);
  assert.ok(page.includes('>404</h1><div style="display:inline-block">'));
  assert.ok(page.includes('This page could not be found.</h2>'));
  assert.ok(page.includes('name="robots" content="noindex"'));
  assert.ok(!page.includes('rel="canonical"'));
});
