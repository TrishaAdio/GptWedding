import subsetFont from 'subset-font';
import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { weddingConfig } from '../src/data/wedding.config.js';

const output = path.resolve('public/fonts');
const modules = path.resolve('node_modules/@fontsource');
await mkdir(output, { recursive: true });

const copies = [
  ['tiro-bangla/files/tiro-bangla-bengali-400-normal.woff2', 'tiro-bangla-bengali-400-normal.woff2'],
  ['hind-siliguri/files/hind-siliguri-bengali-400-normal.woff2', 'hind-siliguri-bengali-400-normal.woff2'],
  ['hind-siliguri/files/hind-siliguri-bengali-600-normal.woff2', 'hind-siliguri-bengali-600-normal.woff2'],
  ['cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff2', 'cormorant-garamond-latin-600-normal.woff2'],
  ['cormorant-garamond/files/cormorant-garamond-latin-600-italic.woff2', 'cormorant-garamond-latin-600-italic.woff2'],
  ['inter/files/inter-latin-400-normal.woff2', 'inter-latin-400-normal.woff2'],
  ['inter/files/inter-latin-600-normal.woff2', 'inter-latin-600-normal.woff2'],
];
await Promise.all(copies.map(([source, target]) => copyFile(path.join(modules, source), path.join(output, target))));

const galadaSource = await readFile(path.join(modules, 'galada/files/galada-bengali-400-normal.woff2'));
const coupleGlyphs = [
  weddingConfig.couple.groom.name.bn,
  weddingConfig.couple.bride.name.bn,
  'অ ঋ ও',
].join(' ');
const galadaSubset = await subsetFont(galadaSource, coupleGlyphs, { targetFormat: 'woff2' });
await writeFile(path.join(output, 'galada-bengali-400-normal.woff2'), galadaSubset);

console.log(`Prepared self-hosted fonts; Galada subset is ${Math.round(galadaSubset.byteLength / 1024)} KB.`);
