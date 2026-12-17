# অর্ণব ও ঋতুপর্ণা — Sabeki Daker Saaj Wedding Invitation

A production-ready, mobile-first Bengali wedding invitation built as a single scrolling page. The visual language translates traditional **Daker Saaj** materials—shola pith, rangta, jori, lal-paar and mukut forms—into a restrained modern interface.

## Stack and rationale

- **Vite + vanilla JavaScript:** minimal runtime and direct control over rendering, accessibility and bundle splitting.
- **Layered modern CSS:** custom properties, container queries, `clamp()`, safe-area insets and motion fallbacks without a UI framework.
- **GSAP + ScrollTrigger and Lenis:** dynamically loaded only on high-tier devices. Medium and low tiers use native scroll and IntersectionObserver.
- **Sharp:** development-only placeholder image generation.
- **subset-font:** rebuilds the Galada font subset from the Bengali couple names in the config on every development/build start.

The initial JavaScript is **20.8 kB gzipped**. GSAP, Lenis, the map controller, RSVP controller, lightbox, calendar writer and confetti are separate lazy chunks.

## Project structure

```text
.
├── index.html
├── public/
│   ├── fonts/                   # Self-hosted WOFF2 fonts
│   ├── media/                   # Replace photos, music and OG artwork here
│   │   └── motifs/              # Chalchitra, kalka, shola and lal-paar SVGs
│   ├── _headers                 # Netlify/Cloudflare security and cache headers
│   ├── manifest.webmanifest
│   └── sw.js
├── scripts/
│   ├── browser-check.mjs        # Responsive and interaction checks
│   ├── check-build.mjs          # Required files and bundle budgets
│   ├── generate-placeholders.mjs
│   ├── lighthouse-check.mjs
│   └── prepare-fonts.mjs
├── src/
│   ├── data/wedding.config.js   # All editable wedding content and colours
│   ├── js/
│   │   ├── core/                # Quality, motion, intro, audio and global controls
│   │   ├── sections/            # Section renderers and controllers
│   │   └── utils/
│   ├── styles/                  # Tokens, sections, motion, responsive and print
│   └── main.js
└── vite.config.js
```

## Setup

Requires Node.js 22.12 or newer.

```bash
npm install
npm run dev
```

Create an optimized production build:

```bash
npm run build
npm run check
```

The built site is written to `dist/`.

## Edit the wedding

Edit **only** [`src/data/wedding.config.js`](src/data/wedding.config.js) for names, copy, dates, events, colours, addresses, contacts, RSVP settings, privacy, theme and media paths. Add or replace files under `public/media/`.

Important launch edits:

1. Production metadata currently targets `https://trishaadio.github.io/GptWedding/`; change `meta.siteUrl` and `meta.ogImage` only if the deployment URL changes.
2. Confirm `venue.lat`, `venue.lng` and `venue.placeUrl`. The supplied `22.5000, 88.3600` is explicitly marked as a placeholder.
3. Add the full reception address and coordinates where marked `TODO`.
4. Replace the placeholder phone numbers if they are not final.
5. Set `privacy.noIndex` deliberately. It defaults to `true` for a private invitation.
6. Optionally set `privacy.password` to show a password field on the opening gate.
7. Set the RSVP endpoint or keep the WhatsApp fallback.
8. Replace all placeholder photos and the audio file before sharing.

Bengali calendar dates are manual overrides in the config, so the supplied dates remain exact and do not depend on a calendar conversion library.

### Guest personalisation

Append a URL-encoded guest name:

```text
https://your-domain.example/?guest=মৌসুমী
```

This renders:

```text
প্রিয় মৌসুমী, আপনাকে সাদর আমন্ত্রণ।
```

The value is inserted with `textContent`, not HTML.

### Optional password gate

Set `privacy.password` to a non-empty string to require it before the invitation opens. Leave it empty to omit the field entirely. This is a client-side privacy deterrent, not strong access control: any password shipped in a static JavaScript bundle can be discovered. For confidential invitations, add authentication at the hosting/CDN layer.

## Replace photos

The included abstract placeholders make the layout usable immediately. Replace these files while keeping the same paths, or change the paths in the config:

- `hero-couple.{avif,webp,jpg}`
- `groom-portrait.{avif,webp,jpg}`
- `bride-portrait.{avif,webp,jpg}`
- `pre-wedding-01` through `pre-wedding-08` in AVIF, WebP and JPEG
- `pre-wedding-XX-lqip.jpg` for the tiny blur-up placeholder

Each base image also has responsive candidates. Keep these suffixes or change `responsiveWidths` in the config:

- Hero: `hero-couple-640`, `hero-couple-960`, `hero-couple-1280`
- Profiles and gallery: `-480` and `-800`
- Export every candidate as AVIF, WebP and JPEG

Recommended exports:

- Hero: portrait 4:5, AVIF/WebP below 150 kB for mobile.
- Profiles: 1000×1300.
- Gallery portrait: 1000×1400; landscape: 1200×1000.
- Keep the configured `width` and `height` values aligned with actual files to prevent CLS.

`npm run assets` regenerates the abstract placeholder set and **overwrites files with these names**. Do not run it after adding final photography unless you first change the output paths.

## Fonts

`npm run build` runs `npm run fonts` first. It copies the two critical Bengali fonts locally and automatically subsets Galada to the configured Bengali couple names and initials. Changing the names in the config is therefore sufficient; the next build regenerates the subset.

Only Tiro Bangla and Hind Siliguri are preloaded. All fonts use `font-display: swap`.

## Music

Replace:

```text
public/media/shehnai-instrumental.mp3
```

Then set:

```js
music: {
  // ...
  isPlaceholder: false,
}
```

Audio uses `preload="none"`, starts only after a guest gesture and is muted/off by default. Use an audio file you have permission to publish.

## RSVP backends

The default `rsvp.endpoint` is empty. Form submission then opens a prefilled WhatsApp response to the configured RSVP number.

For Formspree:

```js
rsvp: {
  endpoint: 'https://formspree.io/f/YOUR_FORM_ID',
  method: 'POST',
  provider: 'formspree',
}
```

For Google Apps Script, Supabase or another endpoint, use a URL that accepts `multipart/form-data` and returns a 2xx response. A hidden `public/netlify-form.html` definition is included for Netlify Forms; set the endpoint/provider according to the deployed form route.

Failed network submissions keep the entered values and focus the WhatsApp fallback.

## Map behavior

The venue section begins with a lightweight CSS facade. On medium/high tiers, the map controller is imported near the section and the iframe loads with a 300 px IntersectionObserver margin. On low tier, the iframe never loads; “ম্যাপ দেখুন” opens external Google Maps instead.

All three event venues appear as keyboard-operable tabs. Events without confirmed coordinates use a text search URL.

## Invitation image, PDF and calendar

- **কার্ড ডাউনলোড:** renders a 1200×1600 PNG locally with Canvas after fonts are ready.
- **PDF / প্রিন্ট:** opens the browser print flow with an A4 invitation-only stylesheet; choose “Save as PDF”.
- **ক্যালেন্ডারে রাখুন:** creates a local `.ics` file dynamically.
- **Google Calendar:** opens a prefilled event template with the `Asia/Kolkata` timezone.

## Quality tiers

The startup classifier considers reduced motion, data saver, connection type, device memory, CPU cores, screen size, DPR, coarse pointer, user-agent client hints and a battery-saver hint where exposed.

| Tier | Behavior |
| --- | --- |
| High | Deferred GSAP/Lenis, two scrub sequences, parallax, Canvas petals, tilt and richer ambient motion |
| Medium | Native scroll, IntersectionObserver reveals, four CSS decorative petals, no backdrop filter |
| Low | Native scroll, simple reveals, no particles/parallax/smoke/glow, static invitation interior and map facade only |

A one-second rAF probe confirms the initial choice. The shared frame loop keeps monitoring; an average below 45 FPS for two seconds downgrades one tier. A session never upgrades again, which prevents visual flicker. `prefers-reduced-motion: reduce` forces low tier and instant state changes.

## Privacy, SEO and link previews

- No analytics, advertising trackers, cookies or autoplay requests.
- Phone numbers appear only inside explicit tap-to-call controls.
- `privacy.noIndex: true` emits `noindex, nofollow, noarchive` at build time.
- Open Graph/Twitter metadata and three Event JSON-LD records are included.
- Replace `public/media/og-preview.jpg` with final 1200×630 artwork, or edit `ogSvg()` in `scripts/generate-placeholders.mjs` and run `npm run assets` before replacing final photos.
- WhatsApp and social previews require absolute production values for `meta.siteUrl` and `meta.ogImage`.

The local Lighthouse SEO score is intentionally reduced while `noIndex` is enabled.

## Deployment

### Netlify

- Build command: `npm run build`
- Publish directory: `dist`
- `public/_headers` is copied automatically.

### Vercel or Cloudflare Pages

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Recreate the rules in `public/_headers` in the host’s header configuration if that host does not consume Netlify-style headers.

### GitHub Pages

`base: './'` and relative media paths are configured for the `GptWedding` project subpath. The built `dist/` directory can be published from a `gh-pages` branch.

## Validation commands

```bash
npm run build
npm run check
npm run test:browser
npm run audit:lighthouse
```

For the browser suite on a local machine:

```bash
npx playwright install chromium firefox webkit
```

### Measured results

Measured on 17 December 2026 with Lighthouse 13.9.0, headless Chromium, mobile emulation and simulated throttling:

| Metric | Result | Target |
| --- | ---: | ---: |
| Performance | **99** | ≥ 90 |
| Accessibility | **100** | 100 |
| Best Practices | **100** | 100 |
| LCP | **1.58 s** | < 2.5 s |
| TBT | **64 ms** | < 200 ms |
| CLS | **0.003** | < 0.05 |
| Initial JavaScript | **20.8 kB gzip** | < 150 kB gzip |

Automated Chromium checks pass at 360×640, 390×844, 412×915, 768×1024, 1024×768, 1440×900 and 1920×1080. They cover the intro, guest personalisation, Bengali/English switching, no horizontal overflow, 44 px targets, countdown numerals, quality tiers, reduced motion, deferred motion chunks, card reveal, calendar download, venue tabs, lightbox keyboard behavior, RSVP validation, dark theme and Android in-app WebView emulation.

Firefox and WebKit binaries could be downloaded in the build sandbox, but the sandbox lacks their required GTK/GStreamer system libraries and has no package manager. Those runs are recorded as skipped in `reports/browser-check.json`. Final release QA should still be performed on physical Chrome Android, iOS Safari, WhatsApp/Facebook/Instagram in-app browsers, desktop Firefox, Safari and Edge. Lab emulation cannot prove real-device thermals, sustained 55–60 FPS or field INP.

Generated summaries are available in:

- `reports/build-check.json`
- `reports/browser-check.json`
- `reports/lighthouse-mobile.json`

Screenshots are available in the Kiro session artifacts.

## Performance release checklist

- [ ] Replace every placeholder image with compressed AVIF/WebP/JPEG files.
- [ ] Keep the mobile hero under about 150 kB.
- [ ] Confirm image dimensions match config and no element causes horizontal overflow.
- [ ] Test Fast 3G/4G and 4× CPU slowdown on a real mid-range Android device.
- [ ] Confirm the runtime tier downgrades when sustained FPS falls below 45.
- [ ] Verify reduced motion, keyboard navigation, screen-reader labels and focus order.
- [ ] Confirm map, calls, WhatsApp and calendar links on iOS and Android.
- [ ] Submit RSVP once against the production backend and test its WhatsApp fallback.
- [ ] Replace canonical/OG URLs and inspect the actual WhatsApp preview.
- [ ] Confirm `privacy.noIndex` matches the families’ preference.
- [ ] Test the final licensed audio file after a user gesture.
- [ ] Re-run all four validation commands after final media is added.
