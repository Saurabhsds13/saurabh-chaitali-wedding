import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import sharp from 'sharp';

/**
 * Reads the real pixel size of every photo in public/assets/images and exposes it as
 * `virtual:photo-meta`, so the gallery can pick each frame's shape from the photo itself.
 * (Restart `npm run dev` after adding new photos.)
 */
const IMAGES_DIR = fileURLToPath(new URL('./public/assets/images', import.meta.url));
const walk = (dir) =>
  fs.existsSync(dir)
    ? fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]))
    : [];
const photoMeta = () => {
  const id = 'virtual:photo-meta';
  return {
    name: 'photo-meta',
    resolveId: (source) => (source === id ? `\0${id}` : null),
    async load(resolved) {
      if (resolved !== `\0${id}`) return null;
      const meta = {};
      for (const file of walk(IMAGES_DIR).filter((f) => /\.(jpe?g|png|webp)$/i.test(f))) {
        try {
          const m = await sharp(file).metadata();
          const swap = (m.orientation || 1) > 4; // phone photos carry a rotation flag
          meta[path.relative(IMAGES_DIR, file).split(path.sep).join('/')] = { w: swap ? m.height : m.width, h: swap ? m.width : m.height };
        } catch {
          /* unreadable image: skip it */
        }
      }
      return `export default ${JSON.stringify(meta)};`;
    },
  };
};

// Relative base ('./') keeps every asset path working on GitHub Pages,
// whether the site lives at user.github.io/ or user.github.io/repo-name/.
export default defineConfig({
  base: './',
  build: {
    assetsDir: 'static', // keeps bundles apart from public/assets (photos, audio)
    target: 'es2022',
  },
  plugins: [
    photoMeta(),
    {
      // Absolute URLs are required for WhatsApp / Open Graph previews.
      // Set SITE_URL at build time (the GitHub workflow does this automatically).
      name: 'site-url',
      transformIndexHtml: (html) =>
        html.replaceAll('__SITE_URL__', process.env.SITE_URL || ''),
    },
  ],
});

