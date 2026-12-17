import { defineConfig } from 'vite';
import { weddingConfig } from './src/data/wedding.config.js';

const meta = weddingConfig.meta;
const robots = weddingConfig.privacy.noIndex
  ? 'noindex, nofollow, noarchive'
  : 'index, follow, max-image-preview:large';
const htmlEscape = (value) => String(value)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;');

export default defineConfig({
  base: './',
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    sourcemap: false,
    assetsInlineLimit: 2048,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('gsap')) return 'motion-gsap';
          if (id.includes('lenis')) return 'motion-lenis';
        },
      },
    },
  },
  server: {
    host: '0.0.0.0',
  },
  plugins: [
    {
      name: 'wedding-config-meta',
      transformIndexHtml(html) {
        const replacements = {
          __TITLE__: meta.titleBn,
          __DESCRIPTION__: meta.descriptionBn,
          __OG_ALT__: meta.ogAltBn,
          __OG_IMAGE__: meta.ogImage,
          __CANONICAL_URL__: meta.siteUrl,
          __ROBOTS__: robots,
          __THEME_COLOR__: weddingConfig.theme.colors.maroon,
          __SKIP_LINK__: weddingConfig.ui.skipLink.bn,
          __NOSCRIPT_DATE__: `${weddingConfig.wedding.gregorianDate.bn} · ${weddingConfig.wedding.time.bn}`,
          __NOSCRIPT_VENUE__: `${weddingConfig.venue.name.bn}, ${weddingConfig.venue.address.bn}`,
          __JAVASCRIPT_REQUIRED__: weddingConfig.ui.javascriptRequired.bn,
        };
        return Object.entries(replacements).reduce(
          (output, [token, value]) => output.replaceAll(token, htmlEscape(value)),
          html,
        );
      },
    },
  ],
});
