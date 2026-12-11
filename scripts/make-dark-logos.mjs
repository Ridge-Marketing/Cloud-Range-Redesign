// Builds versions of the customer logos for dark backgrounds (concept A's hero strip).
//   public/logos/white/*.png  every ink pixel white
//   public/logos/color/*.png  brand colors kept; black, gray and navy type turned white
// In both, white backgrounds and white details inside a logo (Bain's backdrop,
// the BlueCross figure) become transparent.
// Usage: node scripts/make-dark-logos.mjs
import sharp from 'sharp';
import { readdir, mkdir } from 'node:fs/promises';
import path from 'node:path';

const src     = 'public/logos';
const knee    = 0.6;  // white version: luminance drop that counts as full ink
const minSat  = 0.3;  // color version: below this saturation an ink color is treated as type and turned white
const minLum  = 0.1;  // color version: darker than this (navy, near-black) is also turned white

const lum = (r, g, b) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;

for (const dir of ['white', 'color']) await mkdir(path.join(src, dir), { recursive: true });

for (const file of (await readdir(src)).filter((f) => f.endsWith('.png'))) {
  const { data, info } = await sharp(path.join(src, file)).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const white = Buffer.from(data);
  const color = Buffer.from(data);

  for (let i = 0; i < data.length; i += 4) {
    const [r, g, b, a] = [data[i], data[i + 1], data[i + 2], data[i + 3]];

    // White: alpha from how dark the pixel is.
    const ink    = Math.min(1, (1 - lum(r, g, b)) / knee);
    white[i]     = 255;
    white[i + 1] = 255;
    white[i + 2] = 255;
    white[i + 3] = Math.round(ink * a);

    // Color: un-mix the pixel from a white matte (alpha = 1 - min channel), recovering the ink color.
    const alpha = 1 - Math.min(r, g, b) / 255;
    if (alpha < 0.004) { color[i + 3] = 0; continue; }
    const un   = (c) => Math.max(0, Math.min(255, (c - (1 - alpha) * 255) / alpha));
    const ir   = un(r), ig = un(g), ib = un(b);
    const max  = Math.max(ir, ig, ib), min = Math.min(ir, ig, ib);
    const sat  = max === 0 ? 0 : (max - min) / max;
    const keep = sat >= minSat && lum(ir, ig, ib) >= minLum;
    color[i]     = keep ? ir : 255;
    color[i + 1] = keep ? ig : 255;
    color[i + 2] = keep ? ib : 255;
    color[i + 3] = Math.round(alpha * a);
  }

  await sharp(white, { raw: info }).png().toFile(path.join(src, 'white', file));
  await sharp(color, { raw: info }).png().toFile(path.join(src, 'color', file));
  console.log(file);
}
