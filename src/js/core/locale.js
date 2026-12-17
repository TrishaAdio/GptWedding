import { setTextLocale } from '../utils/text.js';

export function createLocaleController(config, root) {
  let locale = config.locale.default;
  const saved = safeStorageGet('wedding-locale');
  if (saved === 'bn' || saved === 'en') locale = saved;

  const apply = (nextLocale, announce = false) => {
    locale = nextLocale;
    document.documentElement.lang = locale;
    document.documentElement.dataset.locale = locale;
    setTextLocale(root, locale);
    root.querySelectorAll('[data-locale-toggle]').forEach((button) => {
      button.setAttribute('aria-pressed', String(locale === 'en'));
    });
    root.querySelectorAll('[data-locale-only]').forEach((element) => {
      element.hidden = element.dataset.localeOnly !== locale;
    });
    safeStorageSet('wedding-locale', locale);
    document.dispatchEvent(new CustomEvent('localechange', { detail: { locale, announce } }));
  };

  root.addEventListener('click', (event) => {
    const button = event.target.closest('[data-locale-toggle]');
    if (!button) return;
    apply(locale === 'bn' ? 'en' : 'bn', true);
  });

  apply(locale);
  return { get locale() { return locale; }, set: apply };
}

function safeStorageGet(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}

function safeStorageSet(key, value) {
  try { localStorage.setItem(key, value); } catch { /* Private browsing can block storage. */ }
}
