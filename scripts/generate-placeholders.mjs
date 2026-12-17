import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const output = path.resolve('public/media');
await mkdir(output, { recursive: true });

const palettes = [
  ['#2A0A12', '#8F1831', '#E8D08A'],
  ['#5A0F1E', '#C45A56', '#FFF8EC'],
  ['#1C3425', '#2F5D3A', '#F2B632'],
  ['#3B1019', '#9D2338', '#D9D6CE'],
  ['#6A3E19', '#C7862E', '#FFF1B8'],
  ['#1E132B', '#6D315A', '#E8D08A'],
  ['#3A1111', '#B3122C', '#F6D790'],
  ['#152A24', '#41705A', '#FFF8EC'],
];

for (let index = 1; index <= 8; index += 1) {
  const landscape = index % 3 === 2;
  const width = landscape ? 1200 : 1000;
  const height = landscape ? 1000 : 1400;
  const name = `pre-wedding-${String(index).padStart(2, '0')}`;
  await renderResponsiveFormats(name, photoSvg(width, height, index, palettes[index - 1]), width, height, [480, 800]);
  await sharp(Buffer.from(photoSvg(width, height, index, palettes[index - 1])))
    .resize({ width: 36 })
    .blur(2)
    .jpeg({ quality: 28, progressive: true })
    .toFile(path.join(output, `${name}-lqip.jpg`));
}

await renderResponsiveFormats('hero-couple', photoSvg(1600, 2000, 9, palettes[0], true), 1600, 2000, [640, 960, 1280], { jpeg: 68, webp: 68, avif: 42 });
await renderResponsiveFormats('groom-portrait', portraitSvg(1000, 1300, 'ARNAB', '#2A0A12', '#8F1831'), 1000, 1300, [480, 800]);
await renderResponsiveFormats('bride-portrait', portraitSvg(1000, 1300, 'RITUPARNA', '#5A0F1E', '#C45A56'), 1000, 1300, [480, 800]);
await sharp(Buffer.from(ogSvg())).jpeg({ quality: 86, progressive: true }).toFile(path.join(output, 'og-preview.jpg'));
await sharp(Buffer.from(iconSvg(192))).png().toFile(path.join(output, 'icon-192.png'));
await sharp(Buffer.from(iconSvg(512))).png().toFile(path.join(output, 'icon-512.png'));

async function renderResponsiveFormats(name, svg, width, height, responsiveWidths, quality = {}) {
  await renderFormats(name, svg, width, height, quality);
  await Promise.all(responsiveWidths.map((responsiveWidth) => {
    const responsiveHeight = Math.round(height * (responsiveWidth / width));
    return renderFormats(`${name}-${responsiveWidth}`, svg, responsiveWidth, responsiveHeight, quality);
  }));
}

async function renderFormats(name, svg, width, height, quality = {}) {
  const source = Buffer.from(svg);
  await Promise.all([
    sharp(source).resize(width, height).jpeg({ quality: quality.jpeg ?? 80, progressive: true, chromaSubsampling: '4:2:0' }).toFile(path.join(output, `${name}.jpg`)),
    sharp(source).resize(width, height).webp({ quality: quality.webp ?? 74, smartSubsample: true }).toFile(path.join(output, `${name}.webp`)),
    sharp(source).resize(width, height).avif({ quality: quality.avif ?? 46, effort: 5 }).toFile(path.join(output, `${name}.avif`)),
  ]);
}

function photoSvg(width, height, index, palette, hero = false) {
  const [dark, mid, accent] = palette;
  const portrait = height > width;
  const archWidth = width * (hero ? .72 : .76);
  const archX = (width - archWidth) / 2;
  const archTop = height * .12;
  const archBottom = height * .84;
  const center = width / 2;
  const labelY = height - 72;
  const grain = Array.from({ length: 90 }, (_, n) => {
    const x = (n * 137 + index * 59) % width;
    const y = (n * 223 + index * 41) % height;
    const r = 1 + (n % 3);
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity="${.025 + (n % 5) * .008}"/>`;
  }).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${dark}"/><stop offset=".58" stop-color="${mid}"/><stop offset="1" stop-color="${dark}"/></linearGradient>
      <radialGradient id="halo"><stop stop-color="${accent}" stop-opacity=".6"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/></radialGradient>
      <pattern id="weave" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M0 9h18M9 0v18" stroke="${accent}" stroke-opacity=".07" stroke-width="1"/></pattern>
    </defs>
    <rect width="${width}" height="${height}" fill="url(#bg)"/>
    <rect width="${width}" height="${height}" fill="url(#weave)"/>
    <ellipse cx="${center}" cy="${height * .42}" rx="${width * .48}" ry="${height * .38}" fill="url(#halo)" opacity=".45"/>
    <path d="M${archX} ${archBottom}V${archTop + archWidth / 2}A${archWidth / 2} ${archWidth / 2} 0 0 1 ${archX + archWidth} ${archTop + archWidth / 2}V${archBottom}" fill="none" stroke="${accent}" stroke-opacity=".76" stroke-width="3"/>
    <path d="M${archX + 28} ${archBottom}V${archTop + archWidth / 2}A${archWidth / 2 - 28} ${archWidth / 2 - 28} 0 0 1 ${archX + archWidth - 28} ${archTop + archWidth / 2}V${archBottom}" fill="none" stroke="${accent}" stroke-opacity=".32" stroke-width="2"/>
    ${lotus(center, height * .17, Math.min(width, height) * .13, accent)}
    ${silhouette(center - width * .105, height * .52, width * .19, height * .4, '#18070b', -5)}
    ${silhouette(center + width * .11, height * .5, width * .18, height * .42, '#240910', 5)}
    <path d="M${center - width * .25} ${height * .77}Q${center} ${height * .68} ${center + width * .25} ${height * .77}" fill="none" stroke="${accent}" stroke-width="3" stroke-opacity=".65"/>
    ${grain}
    <rect x="${width * .06}" y="${height * .045}" width="${width * .88}" height="${height * .91}" rx="${Math.min(width, height) * .02}" fill="none" stroke="${accent}" stroke-opacity=".35" stroke-width="2"/>
    <text x="${center}" y="${labelY}" fill="#FFF8EC" opacity=".9" text-anchor="middle" font-family="Georgia,serif" font-size="${portrait ? 24 : 22}" letter-spacing="5">ARNAB · RITUPARNA</text>
    <text x="${center}" y="${labelY + 32}" fill="${accent}" opacity=".78" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" letter-spacing="3">PLACEHOLDER ${String(index).padStart(2, '0')} · REPLACE IN /PUBLIC/MEDIA</text>
  </svg>`;
}

function portraitSvg(width, height, name, dark, mid) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
    <defs><linearGradient id="p" x2="1" y2="1"><stop stop-color="${dark}"/><stop offset=".55" stop-color="${mid}"/><stop offset="1" stop-color="#2A0A12"/></linearGradient><radialGradient id="h"><stop stop-color="#E8D08A" stop-opacity=".52"/><stop offset="1" stop-color="#E8D08A" stop-opacity="0"/></radialGradient></defs>
    <rect width="100%" height="100%" fill="url(#p)"/><circle cx="500" cy="470" r="390" fill="url(#h)"/>
    <path d="M170 1110c35-290 180-390 330-390s295 100 330 390v190H170Z" fill="#1A0F14"/>
    <circle cx="500" cy="500" r="190" fill="#231015"/>
    <path d="M350 450c24-170 276-190 315 0-75-62-230-62-315 0Z" fill="#120509"/>
    <path d="M140 1130h720" stroke="#E8D08A" stroke-width="3" opacity=".55"/>
    <rect x="48" y="48" width="904" height="1204" rx="30" fill="none" stroke="#E8D08A" stroke-opacity=".48" stroke-width="3"/>
    <text x="500" y="1190" text-anchor="middle" fill="#FFF8EC" font-family="Georgia,serif" font-size="48" letter-spacing="8">${name}</text>
    <text x="500" y="1230" text-anchor="middle" fill="#E8D08A" font-family="Arial,sans-serif" font-size="15" letter-spacing="3">PORTRAIT PLACEHOLDER</text>
  </svg>`;
}

function silhouette(cx, cy, width, height, color, rotate) {
  const head = width * .34;
  return `<g transform="rotate(${rotate} ${cx} ${cy})"><circle cx="${cx}" cy="${cy - height * .28}" r="${head}" fill="${color}"/><path d="M${cx - width / 2} ${cy + height * .45}c12-${height * .38} ${width * .22}-${height * .48} ${width / 2}-${height * .5} ${width * .28} 2 ${width * .44} ${height * .12} ${width / 2} ${height * .5}Z" fill="${color}"/></g>`;
}

function lotus(cx, cy, size, color) {
  return `<g fill="none" stroke="${color}" stroke-width="2" opacity=".68"><path d="M${cx} ${cy - size}c-${size * .35} ${size * .48}-${size * .35} ${size * .78} 0 ${size} ${size * .35}-${size * .22} ${size * .35}-${size * .52} 0-${size}Z"/><path d="M${cx} ${cy}c-${size * .7}-${size * .32}-${size} 0-${size * .9} ${size * .55} ${size * .55}.1 ${size * .9}-${size * .2} ${size * .9}-${size * .55}m0 0c${size * .7}-${size * .32} ${size} 0 ${size * .9} ${size * .55}-${size * .55}.1-${size * .9}-${size * .2}-${size * .9}-${size * .55}"/></g>`;
}

function ogSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><linearGradient id="b" x2="1" y2="1"><stop stop-color="#2A0A12"/><stop offset=".55" stop-color="#5A0F1E"/><stop offset="1" stop-color="#2A0A12"/></linearGradient><linearGradient id="g"><stop stop-color="#8A6A1F"/><stop offset=".5" stop-color="#FFF1B8"/><stop offset="1" stop-color="#C9A24B"/></linearGradient></defs><rect width="1200" height="630" fill="url(#b)"/><path d="M170 540V300a430 430 0 0 1 860 0v240M205 540V310a395 395 0 0 1 790 0v230" fill="none" stroke="url(#g)" stroke-width="3" opacity=".72"/><circle cx="600" cy="120" r="48" fill="none" stroke="#E8D08A" opacity=".6"/><path d="M600 76c-18 28-18 49 0 64 18-15 18-36 0-64m-46 62c32-11 48 0 48 32-31 10-47 0-48-32m92 0c-32-11-48 0-48 32 31 10 47 0 48-32" fill="none" stroke="#E8D08A" stroke-width="2"/><text x="600" y="275" fill="#FFF8EC" text-anchor="middle" font-family="Georgia,serif" font-size="82" font-style="italic">Arnab &amp; Rituparna</text><text x="600" y="348" fill="#E8D08A" text-anchor="middle" font-family="Georgia,serif" font-size="38">THE WEDDING</text><path d="M330 385h540" stroke="#C9A24B"/><text x="600" y="445" fill="#FFF8EC" text-anchor="middle" font-family="Arial,sans-serif" font-size="25" letter-spacing="5">07 · 02 · 2027  |  KOLKATA</text><text x="600" y="520" fill="#E8D08A" text-anchor="middle" font-family="Georgia,serif" font-size="23" font-style="italic">With the blessings of Maa Durga</text><rect x="24" y="24" width="1152" height="582" fill="none" stroke="#C9A24B" stroke-width="2"/></svg>`;
}

function iconSvg(size) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#5A0F1E"/><path d="M32 9c3 9 14 11 17 20 4 13-6 25-17 27-11-2-21-14-17-27C18 20 29 18 32 9Z" fill="#FFF8EC"/><path d="M32 17v31M20 31c8 0 12 5 12 12m12-12c-8 0-12 5-12 12" fill="none" stroke="#C9A24B" stroke-width="3" stroke-linecap="round"/></svg>`;
}
