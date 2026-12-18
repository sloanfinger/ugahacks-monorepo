import { mkdir, readFile, readdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

// src/components/Image.tsx points srcset entries at /_img/w<width>q<quality>/<file>.webp.
// After the build, this finds every such URL in the output and writes the
// resized WebP file from the original in dist. It never enlarges an image,
// which matches the Next image optimizer the site used before.
const IMAGE_URL =
  /\/_img\/w(\d+)q(\d+)(\/[^"'\s]*?\.(?:png|jpe?g|webp))\.webp/gi;

async function listFiles(directory) {
  const entries = await readdir(directory, {
    withFileTypes: true,
    recursive: true,
  });
  return entries
    .filter((entry) => entry.isFile() && /\.(html|css|js)$/.test(entry.name))
    .map((entry) => join(entry.parentPath, entry.name));
}

export default function optimizeImages() {
  return {
    name: "optimize-images",
    hooks: {
      "astro:build:done": async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const urls = new Map();
        for (const file of await listFiles(root)) {
          // HTML attributes escape & as &amp;, which no file name has.
          const text = (await readFile(file, "utf8")).replaceAll("&amp;", "&");
          for (const match of text.matchAll(IMAGE_URL)) {
            urls.set(decodeURI(match[0]), {
              width: Number(match[1]),
              quality: Number(match[2]),
              source: decodeURI(match[3]),
            });
          }
        }
        for (const [url, { width, quality, source }] of urls) {
          const output = join(root, url);
          await mkdir(dirname(output), { recursive: true });
          await sharp(join(root, source))
            .rotate()
            .resize({ width, withoutEnlargement: true })
            .webp({ quality })
            .toFile(output);
        }
        logger.info(`Wrote ${urls.size} resized images.`);
      },
    },
  };
}
