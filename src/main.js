/// <reference types="vite/client" />

import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';
import './styles/sections.css';
import './styles/motion.css';
import './styles/responsive.css';
import './styles/print.css';

import { weddingConfig } from './data/wedding.config.js';
import { renderApp } from './js/render-app.js';
import { createFrameLoop } from './js/core/frame-loop.js';
import { createQualityController } from './js/core/quality.js';
import { createLocaleController } from './js/core/locale.js';
import { initTheme } from './js/core/theme.js';
import { initAudio } from './js/core/audio.js';
import { initIntro } from './js/core/intro.js';
import { initReveals } from './js/core/reveal.js';
import { initInteractions } from './js/core/interactions.js';
import { initCountdown } from './js/sections/countdown-controller.js';
import { initGallery } from './js/sections/gallery-controller.js';
import { initInvitation } from './js/sections/invitation-controller.js';
import { injectEventSchema } from './js/utils/schema.js';

const root = document.querySelector('#app');
if (!(root instanceof HTMLElement)) throw new Error('The #app root element is missing.');
applyThemeTokens(weddingConfig.theme.colors);
renderApp(root, weddingConfig);

const frameLoop = createFrameLoop();
const quality = createQualityController(frameLoop);
const locale = createLocaleController(weddingConfig, root);
const getLocale = () => locale.locale;

initTheme(weddingConfig, root);
const audio = initAudio(weddingConfig, root, getLocale);
initIntro(root, audio, weddingConfig);
initReveals(root);
initInteractions(weddingConfig, root, frameLoop, getLocale);
initCountdown(weddingConfig, root, frameLoop, getLocale);
initGallery(weddingConfig, root, getLocale);
initInvitation(weddingConfig, root, getLocale);
lazyInit(root, '#venue', async () => {
  const { initMap } = await import('./js/sections/map-controller.js');
  initMap(weddingConfig, root, getLocale);
});
lazyInit(root, '#rsvp', async () => {
  const { initRsvp } = await import('./js/sections/rsvp-controller.js');
  initRsvp(weddingConfig, root, getLocale);
});
injectEventSchema(weddingConfig);

let motionStarted = false;
const startMotion = async () => {
  if (motionStarted || quality.tier !== 'high') return;
  motionStarted = true;
  const { initMotion } = await import('./js/core/motion.js');
  await initMotion(root, frameLoop, quality);
};
document.addEventListener('qualityready', startMotion, { once: true });
setTimeout(startMotion, 1300);

if (import.meta.env.PROD && 'serviceWorker' in navigator && location.protocol === 'https:') {
  addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}), { once: true });
}

/**
 * @param {HTMLElement} appRoot
 * @param {string} selector
 * @param {() => Promise<void> | void} initializer
 */
function lazyInit(appRoot, selector, initializer) {
  const section = appRoot.querySelector(selector);
  if (!section) return;
  let started = false;
  const start = () => {
    if (started) return;
    started = true;
    observer?.disconnect();
    appRoot.removeEventListener('focusin', onIntent);
    appRoot.removeEventListener('pointerdown', onIntent, true);
    initializer();
  };
  /** @param {FocusEvent | PointerEvent} event */
  const onIntent = (event) => {
    if (event.target instanceof Element && event.target.closest(selector)) start();
  };
  const observer = 'IntersectionObserver' in window
    ? new IntersectionObserver(([entry]) => entry.isIntersecting && start(), { rootMargin: '800px' })
    : null;
  if (observer) observer.observe(section);
  else start();
  appRoot.addEventListener('focusin', onIntent);
  appRoot.addEventListener('pointerdown', onIntent, true);
}

/** @param {Record<string, string>} colors */
function applyThemeTokens(colors) {
  const style = document.documentElement.style;
  Object.entries(colors).forEach(([key, value]) => {
    const cssName = `--${key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`;
    style.setProperty(cssName, String(value));
  });
}
