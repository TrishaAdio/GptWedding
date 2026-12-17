import { renderIntro } from './sections/intro.js';
import { renderChrome } from './sections/chrome.js';
import { renderHero } from './sections/hero.js';
import { renderInvitation } from './sections/invitation.js';
import { renderCountdown } from './sections/countdown.js';
import { renderCouple } from './sections/couple.js';
import { renderEvents } from './sections/events.js';
import { renderVenue } from './sections/venue.js';
import { renderGallery } from './sections/gallery.js';
import { renderRsvp } from './sections/rsvp.js';
import { renderFooter } from './sections/footer.js';

export function renderApp(root, config) {
  const locale = getSavedLocale(config.locale.default);
  root.innerHTML = `
    ${renderIntro(config, locale)}
    ${renderChrome(config, locale)}
    <main id="main-content">
      ${renderHero(config, locale)}
      ${renderInvitation(config, locale)}
      ${renderCountdown(config, locale)}
      ${renderCouple(config, locale)}
      ${renderEvents(config, locale)}
      ${renderVenue(config, locale)}
      ${renderGallery(config, locale)}
      ${renderRsvp(config, locale)}
    </main>
    ${renderFooter(config, locale)}
    <audio data-wedding-audio src="${config.music.src}" preload="none" loop></audio>
  `;
}

function getSavedLocale(fallback) {
  try {
    const saved = localStorage.getItem('wedding-locale');
    return saved === 'bn' || saved === 'en' ? saved : fallback;
  } catch {
    return fallback;
  }
}
