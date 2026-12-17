import { escapeHTML, localText } from './text.js';

export function pictureMarkup(image, options = {}) {
  const {
    className = '',
    loading = 'lazy',
    fetchPriority = 'auto',
    width = image.width || 1200,
    height = image.height || 1500,
    sizes = '(max-width: 720px) 92vw, 50vw',
    locale = 'bn',
  } = options;
  const alt = localText(image.alt, locale);
  const avifSrcset = buildSrcset(image.avif, image.responsiveWidths, width);
  const webpSrcset = buildSrcset(image.webp, image.responsiveWidths, width);
  const jpegSrcset = buildSrcset(image.src, image.responsiveWidths, width);
  return `<picture class="${escapeHTML(className)}">
    ${image.avif ? `<source srcset="${escapeHTML(avifSrcset)}" type="image/avif" sizes="${escapeHTML(sizes)}">` : ''}
    ${image.webp ? `<source srcset="${escapeHTML(webpSrcset)}" type="image/webp" sizes="${escapeHTML(sizes)}">` : ''}
    <img src="${escapeHTML(image.src)}" ${image.responsiveWidths?.length ? `srcset="${escapeHTML(jpegSrcset)}" sizes="${escapeHTML(sizes)}"` : ''} alt="${escapeHTML(alt)}" width="${width}" height="${height}" loading="${loading}" decoding="async" fetchpriority="${fetchPriority}">
  </picture>`;
}

function buildSrcset(source, responsiveWidths = [], intrinsicWidth) {
  if (!source || !responsiveWidths.length) return source || '';
  const dot = source.lastIndexOf('.');
  const stem = source.slice(0, dot);
  const extension = source.slice(dot);
  const candidates = responsiveWidths
    .filter((width) => width < intrinsicWidth)
    .map((width) => `${stem}-${width}${extension} ${width}w`);
  candidates.push(`${source} ${intrinsicWidth}w`);
  return candidates.join(', ');
}
