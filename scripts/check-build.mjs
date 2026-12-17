import { access, readFile, readdir, stat, writeFile, mkdir } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import path from 'node:path';
import { weddingConfig } from '../src/data/wedding.config.js';

const checks = [];
const failures = [];
const dist = path.resolve('dist');

await verify('production index exists', async () => access(path.join(dist, 'index.html')));
await verify('all eight gallery JPEG placeholders exist', async () => {
  await Promise.all(Array.from({ length: 8 }, (_, index) => access(path.resolve(`public/media/pre-wedding-${String(index + 1).padStart(2, '0')}.jpg`))));
});
await verify('all gallery AVIF and WebP alternatives exist', async () => {
  await Promise.all(weddingConfig.gallery.flatMap((photo) => [access(publicAsset(photo.avif)), access(publicAsset(photo.webp))]));
});
await verify('hero, portraits, OG image and audio placeholder exist', async () => {
  await Promise.all([
    access(path.resolve('public/media/hero-couple.avif')),
    access(path.resolve('public/media/groom-portrait.avif')),
    access(path.resolve('public/media/bride-portrait.avif')),
    access(path.resolve('public/media/og-preview.jpg')),
    access(path.resolve('public/media/shehnai-instrumental.mp3')),
  ]);
});
await verify('responsive image candidates exist', async () => {
  const profileImages = [weddingConfig.couple.groom, weddingConfig.couple.bride].map((person) => ({
    src: person.photo,
    webp: person.photoWebp,
    avif: person.photoAvif,
    responsiveWidths: person.photoResponsiveWidths,
  }));
  const images = [weddingConfig.couple.heroPhoto, ...profileImages, ...weddingConfig.gallery];
  await Promise.all(images.flatMap((image) => image.responsiveWidths.flatMap((width) =>
    [image.src, image.webp, image.avif].map((source) => access(publicAsset(responsivePath(source, width)))),
  )));
});
await verify('critical Bengali fonts are self-hosted', async () => {
  await Promise.all([
    access(path.resolve('public/fonts/tiro-bangla-bengali-400-normal.woff2')),
    access(path.resolve('public/fonts/hind-siliguri-bengali-400-normal.woff2')),
    access(path.resolve('public/fonts/galada-bengali-400-normal.woff2')),
  ]);
});
await verify('Galada couple-name subset stays below 20 KB', async () => {
  const info = await stat(path.resolve('public/fonts/galada-bengali-400-normal.woff2'));
  if (info.size > 20 * 1024) throw new Error(`${info.size} bytes`);
});
await verify('optimized hero fallback stays near 150 KB', async () => {
  const info = await stat(path.resolve('public/media/hero-couple.jpg'));
  if (info.size > 155 * 1024) throw new Error(`${Math.round(info.size / 1024)} KB`);
});
await verify('initial JavaScript stays below 150 KB gzip', async () => {
  const assets = await readdir(path.join(dist, 'assets'));
  const main = assets.find((name) => /^index-.*\.js$/.test(name));
  if (!main) throw new Error('main bundle not found');
  const source = await readFile(path.join(dist, 'assets', main));
  const bytes = gzipSync(source).byteLength;
  checks.push({ metric: 'initialJsGzipBytes', value: bytes });
  if (bytes > 150 * 1024) throw new Error(`${Math.round(bytes / 1024)} KB gzip`);
});
await verify('built HTML has no unresolved template tokens', async () => {
  const html = await readFile(path.join(dist, 'index.html'), 'utf8');
  if (/__[A-Z_]+__/.test(html)) throw new Error('unresolved token found');
});
await verify('countdown target and timezone match the brief', async () => {
  if (weddingConfig.wedding.dateTime !== '2027-02-07T19:30:00+05:30') throw new Error('countdown target changed');
  if (weddingConfig.locale.timezone !== 'Asia/Kolkata') throw new Error('timezone changed');
});
await verify('all required wedding events are configured', async () => {
  const titles = weddingConfig.events.map((event) => event.title.bn);
  for (const title of ['গায়ে হলুদ', 'শুভ বিবাহ', 'বউভাত / রিসেপশন']) {
    if (!titles.includes(title)) throw new Error(`missing ${title}`);
  }
});

await mkdir('reports', { recursive: true });
const report = { generatedAt: new Date().toISOString(), passed: failures.length === 0, checks, failures };
await writeFile('reports/build-check.json', JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
if (failures.length) process.exitCode = 1;

function publicAsset(source) {
  return path.resolve('public', source.replace(/^\.?\//, ''));
}

function responsivePath(source, width) {
  const dot = source.lastIndexOf('.');
  return `${source.slice(0, dot)}-${width}${source.slice(dot)}`;
}

async function verify(name, callback) {
  try {
    await callback();
    checks.push({ name, passed: true });
  } catch (error) {
    checks.push({ name, passed: false, error: error.message });
    failures.push(`${name}: ${error.message}`);
  }
}
