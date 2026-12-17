export function initTheme(config, root) {
  if (!config.theme.allowToggle) {
    root.querySelectorAll('[data-theme-toggle]').forEach((button) => button.hidden = true);
    return;
  }

  const systemTheme = matchMedia('(prefers-color-scheme: dark)');
  let preference = getSavedPreference() || config.theme.defaultMode;
  apply(preference);

  root.addEventListener('click', (event) => {
    const button = event.target.closest('[data-theme-toggle]');
    if (!button) return;
    preference = preference === 'light' ? 'night' : preference === 'night' ? 'auto' : 'light';
    apply(preference);
  });

  systemTheme.addEventListener?.('change', () => {
    if (preference === 'auto') apply('auto', false);
  });

  function apply(nextPreference, persist = true) {
    preference = nextPreference;
    const resolved = preference === 'auto' ? (systemTheme.matches ? 'night' : 'light') : preference;
    document.documentElement.dataset.theme = resolved;
    document.documentElement.dataset.themePreference = preference;
    root.querySelectorAll('[data-theme-toggle]').forEach((button) => {
      button.setAttribute('aria-pressed', String(resolved === 'night'));
      button.querySelector('[data-theme-icon]').innerHTML = themeIcon(preference, resolved);
      const label = preference === 'light'
        ? config.ui.theme
        : preference === 'night'
          ? config.ui.autoTheme
          : config.ui.lightTheme;
      button.dataset.ariaBn = label.bn;
      button.dataset.ariaEn = label.en;
      button.setAttribute('aria-label', label[document.documentElement.lang] ?? label.bn);
    });
    if (persist) {
      try { localStorage.setItem('wedding-theme', preference); } catch { /* Storage can be blocked. */ }
    }
  }
}

function getSavedPreference() {
  try {
    const value = localStorage.getItem('wedding-theme');
    return ['light', 'night', 'auto'].includes(value) ? value : null;
  } catch {
    return null;
  }
}

function themeIcon(preference, resolved) {
  if (preference === 'auto') {
    return '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="17"/><path d="M24 7a17 17 0 0 0 0 34Z"/></svg>';
  }
  return resolved === 'night'
    ? '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="8"/><path d="M24 4v7m0 26v7M4 24h7m26 0h7M10 10l5 5m18 18 5 5m0-28-5 5M15 33l-5 5"/></svg>'
    : '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M38 31A17 17 0 0 1 17 10a17 17 0 1 0 21 21Z"/></svg>';
}
