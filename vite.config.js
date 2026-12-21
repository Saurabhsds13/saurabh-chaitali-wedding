import { defineConfig } from 'vite';

// Relative base ('./') keeps every asset path working on GitHub Pages,
// whether the site lives at user.github.io/ or user.github.io/repo-name/.
export default defineConfig({
  base: './',
  build: {
    assetsDir: 'static', // keeps bundles apart from public/assets (photos, audio)
    target: 'es2022',
  },
  plugins: [
    {
      // Absolute URLs are required for WhatsApp / Open Graph previews.
      // Set SITE_URL at build time (the GitHub workflow does this automatically).
      name: 'site-url',
      transformIndexHtml: (html) =>
        html.replaceAll('__SITE_URL__', process.env.SITE_URL || ''),
    },
  ],
});

