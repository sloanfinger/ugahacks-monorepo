import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { join, resolve } from 'node:path';

const dist = resolve('dist');
const home = await readFile(join(dist, 'index.html'), 'utf8');

async function files(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  return (await Promise.all(entries.map(entry => entry.isDirectory()
    ? files(join(directory, entry.name)) : join(directory, entry.name)))).flat();
}

async function localFile(url, base = new URL('https://artifact.test/')) {
  const parsed = new URL(url.replaceAll('&amp;', '&'), base);
  if (parsed.origin !== 'https://artifact.test') return;
  const path = resolve(dist, `.${decodeURIComponent(parsed.pathname)}`);
  assert.ok(path.startsWith(`${dist}/`), `Asset escapes output: ${url}`);
  assert.ok((await stat(path)).isFile(), `Missing asset: ${url}`);
}

test('the single real route contains event information and all sections before hydration', async () => {
  const htmlFiles = (await files(dist)).filter(path => path.endsWith('.html'));
  assert.deepEqual(htmlFiles.sort(), [join(dist, '404.html'), join(dist, 'index.html')]);
  for (const text of ['UGA MILLER', 'LEARNING CENTER', 'FEBRUARY', '7-9,', '2025',
    'annual hackathon', '48-hour programming sleepover', 'Organization Page',
    'Sponsorship Packet', 'President', 'Venture Fund']) assert.ok(home.includes(text), text);
  for (const anchor of ['about', 'faq', 'team', 'sponsors']) {
    assert.ok(home.includes(`id="${anchor}"`), anchor);
    assert.ok(home.includes(`href="#${anchor}"`), anchor);
  }
  assert.ok(!home.includes('/_next/'));
});

test('FAQ content and accessible accordion controls are prerendered in one React island', () => {
  assert.equal((home.match(/<astro-island\b/g) ?? []).length, 1);
  assert.equal((home.match(/aria-expanded="false"/g) ?? []).length, 10);
  for (let index = 0; index < 10; index++) {
    assert.ok(home.includes(`aria-controls="faq-answer-${index}"`));
    assert.match(home, new RegExp(`id="faq-answer-${index}"[^>]*hidden`));
  }
  for (const content of ['Where will it be held this year?', 'travel reimbursements',
    'Who can sign up?', 'EL Credit', 'el.ugahacks.com', 'MLH Code of Conduct',
    'up to 4 members', 'hello@ugahacks.com']) assert.ok(home.includes(content), content);
  assert.ok(home.includes('href="https://hackp.ac/coc"'));
});

test('metadata and the original organization, team, social, sponsor and packet links survive', () => {
  assert.match(home, /<title>UGAHacks X<\/title>/);
  assert.match(home, /name="description" content="UGAHacks X will be held/);
  const canonical = home.match(/rel="canonical" href="([^"]+)"/);
  assert.ok(canonical);
  const origin = new URL(canonical[1]);
  assert.equal(origin.pathname, '/');
  assert.equal(origin.origin, 'https://x.ugahacks.com');
  for (const href of ['https://ugahacks.com/', 'https://ugahacks.com/#team',
    'https://www.facebook.com/ugahacks', 'https://github.com/ugahacks',
    'https://twitter.com/ugahacks', 'https://instagram.com/ugahacks',
    'https://pinata.cloud/', 'https://hpccsystems.com/', 'https://truist.com',
    'https://www.statefarm.com/', 'https://www.jpmorgan.com/global',
    'https://www.github.com', 'https://www.standoutstickers.com/',
    'https://research.uga.edu/', 'https://uga.edu',
    'https://drive.google.com/file/d/1h_PVP-FCZ9dhL4ltjxBT2w7JFe-zN2c0/view?usp=sharing']) {
    assert.ok(home.includes(`href="${href}"`), href);
  }
});

test('every HTML and CSS asset reference resolves, including responsive art and self-hosted fonts', async () => {
  const urls = new Set([...home.matchAll(/(?:src|href|component-url|renderer-url)="([^"#]+)"/g)]
    .map(match => match[1]).filter(url => url.startsWith('/')));
  for (const match of home.matchAll(/srcset="([^"]+)"/gi)) {
    for (const candidate of match[1].split(',')) urls.add(candidate.trim().split(/\s+/)[0]);
  }
  assert.ok(urls.has('/SponsorsBackground_mobile.png'));
  assert.ok(urls.has('/favicon.ico'));
  for (const url of urls) await localFile(url);
  const cssFiles = (await files(dist)).filter(path => path.endsWith('.css'));
  assert.ok(cssFiles.length > 0);
  let css = '';
  for (const path of cssFiles) {
    const content = await readFile(path, 'utf8');
    css += content;
    const base = new URL(path.slice(dist.length), 'https://artifact.test/');
    for (const match of content.matchAll(/url\(\s*["']?([^\s"')]+)["']?\s*\)/g)) {
      if (!match[1].startsWith('data:')) await localFile(match[1], base);
    }
  }
  // Astro inlines small page-only CSS, such as the Splash fonts, into the page.
  for (const [, content] of home.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)) {
    css += content;
    for (const match of content.matchAll(/url\(\s*["']?([^\s"')]+)["']?\s*\)/g)) {
      if (!match[1].startsWith('data:')) await localFile(match[1]);
    }
  }
  assert.ok(!css.includes('fonts.googleapis.com'));
  assert.match(css, /Inter Variable/);
  assert.match(css, /Distortion-Dos-Analogue\.otf/);
  assert.match(css, /Vidaloka-Regular\.ttf/);
});

test('missing paths get the Next 404 page', async () => {
  const page = await readFile('dist/404.html', 'utf8');
  assert.match(page, /<title>404: This page could not be found\.?<\/title>/);
  assert.ok(page.includes('>404</h1><div style="display:inline-block">'));
  assert.ok(page.includes('This page could not be found.</h2>'));
  assert.ok(page.includes('name="robots" content="noindex"'));
  assert.ok(!page.includes('rel="canonical"'));
});
