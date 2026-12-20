// Shrinks large images in a site's build output, as next/image used to do on request.
// Run from the site folder after the build: node ../../scripts/resize-images.mjs pfp=256 sponsors=800
// Each argument is a folder under dist/ and the widest an image in it may be.
// Smaller images and other folders are left as they are.
import { readdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { extname, join, resolve } from 'node:path';

const sharp = createRequire(resolve('package.json'))('sharp');

for (const arg of process.argv.slice(2)) {
  const [folder, max] = arg.split('=');
  const width = Number(max);
  let count = 0;
  for (const entry of await readdir(join('dist', folder), { recursive: true, withFileTypes: true })) {
    const path = join(entry.parentPath, entry.name);
    const format = extname(path).slice(1).toLowerCase().replace('jpg', 'jpeg');
    if (!entry.isFile() || !['jpeg', 'png', 'webp'].includes(format)) continue;
    // EXIF orientations 5 to 8 turn the image a quarter turn, so it shows at its stored height.
    const { width: stored, height, orientation = 1 } = await sharp(path).metadata();
    if ((orientation >= 5 ? height : stored) <= width) continue;
    const image = sharp(path).rotate().resize({ width, withoutEnlargement: true });
    await writeFile(path, await image.toFormat(format).toBuffer());
    count++;
  }
  console.log(`Resized ${count} images in dist/${folder} to at most ${width}px wide.`);
}
