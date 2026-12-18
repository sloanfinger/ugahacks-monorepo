import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';

const html = await readFile('dist/index.html', 'utf8');

test('home has the original metadata and prerenders the desktop view', () => {
  assert.match(html, /<title>UGAHacks 7<\/title>/);
  assert.match(html, /UGA's premier hackathon at MLC on February 18 - 20, 2022/);
  assert.match(html, /rel="icon" href="\/icons\/favicon.ico"/);
  assert.match(html, /name="viewport" content="width=device-width"/);
  const canonical = html.match(/rel="canonical" href="([^"]+)"/);
  assert.ok(canonical);
  assert.equal(new URL(canonical[1]).pathname, '/');
  for (const text of ['What is UGAHacks?', 'epic 48-hour', 'ABOUT', 'SCHEDULE', 'FAQ', 'SPONSORS', 'WINNERS', 'Reimagine your world']) assert.ok(html.includes(text), text);
  assert.ok(html.includes('href="https://hopin.com/events/ugahacks-7"'));
  assert.equal([...html.matchAll(/<astro-island\b/g)].length, 1);
  assert.equal([...html.matchAll(/data-nimg="intrinsic"/g)].length, 6);
  assert.ok(!html.includes('/_next/'));
});

test('all ten public data URLs remain static JSON with original payloads', async () => {
  const names = { andrei: 'Andrei Spatariu', brandin: 'BrandIn Yau', bryan: 'Bryan Smith', calla: 'Calla', genki: 'Genki Aikawa', hello: 'John Doe', jeffery: 'Jeffery John', mathew: 'Mathew Suarez', neal: 'Neal Patel', pranay: 'Pranay Kumar' };
  assert.deepEqual((await readdir('dist/api')).sort(), Object.keys(names).sort());
  for (const [route, name] of Object.entries(names)) {
    const data = JSON.parse(await readFile(`dist/api/${route}`, 'utf8'));
    assert.equal(data.name, name, route);
    if (route !== 'hello') {
      assert.equal(typeof data.age, 'number');
      assert.equal(typeof data.role, 'string');
      assert.equal(typeof (data.funFact ?? data.hometown), 'string');
    }
  }
  assert.equal(JSON.parse(await readFile('dist/api/calla', 'utf8')).hometown, 'Augusta');
  assert.equal(JSON.parse(await readFile('dist/api/neal', 'utf8')).funFact, 'I am face blind!');
});

test('all rendered assets and CSS fonts and images exist in the static build', async () => {
  const urls = new Set();
  for (const match of html.matchAll(/(?:src|href|component-url|renderer-url)="(\/[^"?#]*)[^"\s]*"/g)) {
    if (match[1] !== '/' && !match[1].startsWith('//')) urls.add(match[1]);
  }
  let allCss = '';
  for (const name of (await readdir('dist/_astro')).filter(file => file.endsWith('.css'))) {
    const css = await readFile(join('dist/_astro', name), 'utf8');
    allCss += css;
    for (const match of css.matchAll(/url\(["']?([^\s)"']+)["']?\)/g)) {
      if (!/^(?:data:|https?:|#)/.test(match[1])) urls.add(new URL(match[1], `https://artifact.test/_astro/${name}`).pathname);
    }
  }
  for (const url of urls) assert.ok((await stat(join('dist', decodeURIComponent(url)))).isFile(), url);
  assert.match(allCss, /ms_sans_serif\.[\w-]+\.woff2/);
  assert.match(allCss, /start-button\.png/);
  assert.match(allCss, /UGAHacks_7_Desktop\.png/);
  assert.ok(!(await readdir('dist')).includes('server'));
});

test('missing paths get the Next 404 page', async () => {
  const page = await readFile('dist/404.html', 'utf8');
  assert.match(page, /<title>404: This page could not be found<\/title>/);
  assert.ok(page.includes('>404</h1><div'));
  assert.ok(page.includes('This page could not be found.</h2>'));
  assert.ok(page.includes('<style>body { margin: 0 }</style>'));
});
