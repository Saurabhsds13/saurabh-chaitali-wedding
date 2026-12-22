/**
 * Optional helper:  npm run images
 *
 * Shrinks photos in public/assets/images/{hero,prewedding,haldi,wedding,details}:
 *  - resizes anything wider than 2000px and re-compresses JPEGs (quality 82)
 *  - converts PNG photos WITHOUT transparency to JPEG (much smaller). When this
 *    happens the file name changes (.png -> .jpg), so update the path in
 *    src/data/weddingData.js. The script prints a reminder.
 * Originals are copied to ./photos-original first (git-ignored), so nothing is lost.
 * Safe to run repeatedly.
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = 'public/assets/images';
const BACKUP = 'photos-original';
const MAX_WIDTH = 2000;
const FOLDERS = ['hero', 'prewedding', 'haldi', 'wedding', 'details'];

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)],
  );

const files = FOLDERS.map((f) => path.join(ROOT, f)).filter(fs.existsSync).flatMap(walk);
let changed = 0;

for (const file of files.filter((f) => /\.(jpe?g|png)$/i.test(f))) {
  const isPng = /\.png$/i.test(file);
  const meta = await sharp(file).metadata();
  const size = fs.statSync(file).size;
  const opaque = isPng ? (await sharp(file).stats()).isOpaque : true;
  const convert = isPng && opaque;

  if (!convert && meta.width <= MAX_WIDTH && size < 600 * 1024) continue;

  const backup = path.join(BACKUP, path.relative(ROOT, file));
  fs.mkdirSync(path.dirname(backup), { recursive: true });
  if (!fs.existsSync(backup)) fs.copyFileSync(file, backup);

  const pipeline = sharp(backup).rotate().resize({ width: MAX_WIDTH, withoutEnlargement: true });

  if (convert) {
    const out = file.replace(/\.png$/i, '.jpg');
    const buffer = await pipeline.flatten({ background: '#ffffff' }).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
    fs.writeFileSync(out, buffer);
    fs.rmSync(file);
    console.log(`${file} -> ${out}: ${(size / 1024).toFixed(0)} KB -> ${(buffer.length / 1024).toFixed(0)} KB  (update the path in weddingData.js)`);
  } else {
    const buffer = isPng
      ? await pipeline.png({ compressionLevel: 9 }).toBuffer()
      : await pipeline.jpeg({ quality: 82, mozjpeg: true }).toBuffer();
    if (buffer.length >= size) continue; // never make a file bigger
    fs.writeFileSync(file, buffer);
    console.log(`${file}: ${(size / 1024).toFixed(0)} KB -> ${(buffer.length / 1024).toFixed(0)} KB`);
  }
  changed++;
}
console.log(changed ? `Optimised ${changed} image(s).` : 'All images already optimised.');
