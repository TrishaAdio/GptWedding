import { toBengali } from '../../data/wedding.config.js';

export function escapeHTML(value = '') {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

export function localText(value, locale = 'bn') {
  if (value == null) return '';
  if (typeof value === 'string') return value;
  return value[locale] ?? value.bn ?? value.en ?? '';
}

export function i18nAttrs(value) {
  const bn = typeof value === 'string' ? value : value?.bn ?? '';
  const en = typeof value === 'string' ? value : value?.en ?? bn;
  return `data-bn="${escapeHTML(bn)}" data-en="${escapeHTML(en)}"`;
}

export function i18nText(value, locale = 'bn') {
  return `<span ${i18nAttrs(value)}>${escapeHTML(localText(value, locale))}</span>`;
}

export function localNumber(value, locale = 'bn') {
  return locale === 'bn' ? toBengali(value) : String(value);
}

export function telHref(phone) {
  return `tel:${String(phone).replace(/[^+\d]/g, '')}`;
}

export function whatsappHref(phone, message) {
  const digits = String(phone).replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function mapsHref(coords, label = '') {
  if (coords?.lat != null && coords?.lng != null) {
    return `https://www.google.com/maps/dir/?api=1&destination=${coords.lat},${coords.lng}`;
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(label)}`;
}

export function setTextLocale(root, locale) {
  root.querySelectorAll('[data-bn][data-en]').forEach((element) => {
    element.textContent = element.dataset[locale] ?? element.dataset.bn;
  });
  root.querySelectorAll('[data-placeholder-bn][data-placeholder-en]').forEach((element) => {
    element.placeholder = element.dataset[`placeholder${locale === 'bn' ? 'Bn' : 'En'}`];
  });
  root.querySelectorAll('[data-aria-bn][data-aria-en]').forEach((element) => {
    element.setAttribute('aria-label', element.dataset[`aria${locale === 'bn' ? 'Bn' : 'En'}`]);
  });
}
