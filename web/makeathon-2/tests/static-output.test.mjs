import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';

const home = await readFile('dist/index.html', 'utf8');

test('home has the original metadata and prerenders every section', () => {
  assert.match(home, /<title>Makeathon II<\/title>/);
  assert.ok(home.includes('UGAHacks Makeathon II is here!'));
  assert.match(home, /name="viewport" content="width=device-width, initial-scale=1"/);
  assert.match(home, /rel="icon" href="\/icons\/favicon.ico"/);
  assert.equal(new URL(home.match(/rel="canonical" href="([^"]+)"/)[1]).href, 'https://2.ugamakes.com/');
  for (const text of ['Dive into a sea of possibilities', 'Driftmier Engineering Center', 'What is a Makeathon?', 'Where will the makeathon be held?', 'Sponsorship Packet']) assert.ok(home.includes(text), text);
  assert.ok(home.includes('href="/packets/UGAMakeathonSponsorshipPacket.pdf"'));
  // Schedule, FAQ and the bubble canvas hydrate, as their "use client" modules did.
  assert.equal([...home.matchAll(/<astro-island\b/g)].length, 3);
  assert.ok(home.includes('id="tsparticles"'));
  assert.ok(!home.includes('/_next/'));
});

test('the ten API URLs return the same JSON text as the Next routes', async () => {
  const expected = {
    alex: { name: 'Alex', role: 'Keyboard Jockey', age: 21, funFact: 'i pay for gpt4' },
    byte: { name: 'Byte', role: 'Mascot', age: 63, funFact: "He's a dog" },
    dhruv: { name: 'Dhruv', role: 'Tech Team', age: 20, funFact: 'Lebron is the GOAT' },
    hannah: { name: 'Hannah', role: 'Tech Organizer', age: 20, funFact: 'I organize the UGA Valorant teams.' },
    justin: { name: 'Justin', role: 'Tech Organizer', age: 21, funFact: "I'm disgusting" },
    kasra: { name: 'Kasra', role: 'Tech Organizer', age: 21, funFact: 'I eat food regularly' },
    max: { name: 'Max', role: 'Tech Team Member', age: 20, funFact: 'I just got a bananna from snelling' },
    nikita: { name: 'Nikita', role: 'Tech Team Member', age: 19, funFact: 'I love rock climbing!' },
    shawn: { name: 'Shawn', role: 'Tech Director', age: 20, funFact: "I'm sexy" },
    vansh: { name: 'Vansh', role: 'IDEK', age: 20, funFact: "I'm you." },
  };
  assert.deepEqual((await readdir('dist/api')).sort(), Object.keys(expected));
  for (const [name, body] of Object.entries(expected)) {
    assert.equal(await readFile(join('dist/api', name), 'utf8'), JSON.stringify(body), name);
  }
});

test('fonts are self-hosted and local assets exist', async () => {
  const urls = new Set();
  for (const match of home.matchAll(/(?:src|href)="(\/[^"?#]*)[^"\s]*"/g)) {
    if (!match[1].startsWith('//') && match[1] !== '/') urls.add(match[1]);
  }
  // Some images use paths relative to the page, as on the live site.
  for (const match of home.matchAll(/src="\.?\/?((?:graphics|icons)\/[^"]+)"/g)) urls.add(`/${match[1]}`);
  let css = '';
  for (const file of await readdir('dist/_astro')) {
    if (!file.endsWith('.css')) continue;
    const content = await readFile(join('dist/_astro', file), 'utf8');
    css += content;
    for (const match of content.matchAll(/url\(["']?([^\s)"']+)["']?\)/g)) {
      if (!/^(?:data:|https?:|#)/.test(match[1])) urls.add(new URL(match[1], 'https://artifact.test/_astro/style.css').pathname);
    }
  }
  assert.ok(!css.includes('fonts.googleapis.com'));
  assert.match(css, /font-family:\s*Alata/);
  assert.match(css, /font-family:\s*Quicksand/);
  for (const url of urls) assert.ok((await stat(join('dist', decodeURIComponent(url)))).isFile(), url);
});

test('missing paths get the Next 404 page', async () => {
  const page = await readFile('dist/404.html', 'utf8');
  assert.match(page, /<title>404: This page could not be found<\/title>/);
  assert.ok(page.includes('>404</h1><div style="display:inline-block">'));
  assert.ok(page.includes('This page could not be found.</h2>'));
});
