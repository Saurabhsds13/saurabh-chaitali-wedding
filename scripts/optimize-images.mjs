/**
 * Optional helper:  npm run images
 *
 * Resizes any photo in public/assets/images that is wider than 2000px and
 * re-compresses it (JPEG quality 82). Originals are copied to ./photos-original
 * first (git-ignored), so nothing is lost. Safe to run repeatedly.
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = 'public/assets/images';
const BACKUP = 'photos-original';
const MAX_WIDTH = 2000;

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)],
  );

let changed = 0;
for (const file of walk(ROOT).filter((f) => /\.(jpe?g|png)$/i.test(f))) {
  const meta = await sharp(file).metadata();
  const size = fs.statSync(file).size;
  if (meta.width <= MAX_WIDTH && size < 600 * 1024) continue;

  const backup = path.join(BACKUP, path.relative(ROOT, file));
  fs.mkdirSync(path.dirname(backup), { recursive: true });
  if (!fs.existsSync(backup)) fs.copyFileSync(file, backup);

  const pipeline = sharp(backup).rotate().resize({ width: MAX_WIDTH, withoutEnlargement: true });
  const buffer = /\.png$/i.test(file)
    ? await pipeline.png({ compressionLevel: 9 }).toBuffer()
    : await pipeline.jpeg({ quality: 82, mozjpeg: true }).toBuffer();
  fs.writeFileSync(file, buffer);
  changed++;
  console.log(`${file}: ${(size / 1024).toFixed(0)} KB -> ${(buffer.length / 1024).toFixed(0)} KB`);
}
console.log(changed ? `Optimised ${changed} image(s).` : 'All images already optimised.');
