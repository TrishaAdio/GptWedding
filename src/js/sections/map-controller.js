import { localText } from '../utils/text.js';

export function initMap(config, root, getLocale) {
  const mapRoot = root.querySelector('[data-map-root]');
  const loadButton = root.querySelector('[data-load-map]');
  if (!mapRoot || !loadButton) return;
  let loaded = false;

  const load = () => {
    if (loaded) return;
    if (document.documentElement.dataset.tier === 'low') {
      window.open(config.venue.placeUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    loaded = true;
    const iframe = document.createElement('iframe');
    iframe.title = `${localText(config.ui.venueHeading, getLocale())}: ${localText(config.venue.name, getLocale())}`;
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    iframe.allowFullscreen = true;
    iframe.src = `https://www.google.com/maps?q=${encodeURIComponent(`${config.venue.lat},${config.venue.lng}`)}&z=15&output=embed`;
    root.querySelector('[data-map-embed]').append(iframe);
    mapRoot.classList.add('is-loaded');
  };

  loadButton.addEventListener('click', load);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && document.documentElement.dataset.tier !== 'low') {
        load();
        observer.disconnect();
      }
    }, { rootMargin: '300px' });
    observer.observe(mapRoot);
  }

  initVenueTabs(root);
  initAddressCopy(config, root, getLocale);
}

function initVenueTabs(root) {
  const tabs = [...root.querySelectorAll('[data-venue-tab]')];
  const panels = [...root.querySelectorAll('[data-venue-panel]')];

  const activate = (tab, focus = false) => {
    tabs.forEach((item) => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
    });
    panels.forEach((panel) => {
      const selected = panel.dataset.venuePanel === tab.dataset.venueTab;
      panel.hidden = !selected;
      if (selected) panel.querySelectorAll('[data-reveal]').forEach((element) => element.classList.add('is-visible'));
    });
    if (focus) tab.focus();
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(tab));
    tab.addEventListener('keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      let nextIndex = index;
      if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = tabs.length - 1;
      activate(tabs[nextIndex], true);
    });
  });
}

function initAddressCopy(config, root, getLocale) {
  const button = root.querySelector('[data-copy-address]');
  if (!button) return;
  button.addEventListener('click', async () => {
    const address = localText(config.venue.address, getLocale());
    try {
      await navigator.clipboard.writeText(address);
    } catch {
      const input = document.createElement('textarea');
      input.value = address;
      input.style.position = 'fixed';
      input.style.opacity = '0';
      document.body.append(input);
      input.select();
      document.execCommand('copy');
      input.remove();
    }
    const span = button.querySelector('span');
    span.textContent = localText(config.ui.copied, getLocale());
    setTimeout(() => span.textContent = localText(config.ui.copyAddress, getLocale()), 1800);
  });
}
