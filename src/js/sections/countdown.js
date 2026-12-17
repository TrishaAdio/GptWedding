import { escapeHTML, i18nAttrs, localText } from '../utils/text.js';
import { icon } from '../utils/icons.js';
import { sectionHeading } from './shared.js';

export function renderCountdown(config, locale) {
  const labels = config.ui.countdownLabels;
  const units = [
    ['days', labels.days],
    ['hours', labels.hours],
    ['minutes', labels.minutes],
    ['seconds', labels.seconds],
  ];
  return `<section class="countdown-section section--dark" id="countdown" aria-labelledby="countdown-heading">
    <div class="diya-glow diya-glow--left" aria-hidden="true"></div>
    <div class="diya-glow diya-glow--right" aria-hidden="true"></div>
    <div class="smoke smoke--one" aria-hidden="true"></div><div class="smoke smoke--two" aria-hidden="true"></div>
    <div class="shell">
      ${sectionHeading(config.wedding.title, config.ui.countdownHeading, locale, { id: 'countdown-heading', light: true })}
      <div class="countdown" data-countdown data-target="${escapeHTML(config.wedding.dateTime)}">
        ${units.map(([unit, label]) => `<div class="countdown-unit">
          <div class="countdown-digits" data-countdown-unit="${unit}" aria-hidden="true"></div>
          <span class="countdown-unit__label" ${i18nAttrs(label)}>${escapeHTML(localText(label, locale))}</span>
        </div>`).join('<span class="countdown-separator" aria-hidden="true">:</span>')}
      </div>
      <p class="countdown-state" data-countdown-state aria-live="polite"></p>
      <div class="countdown-date" data-reveal="group">
        <span ${i18nAttrs(config.wedding.gregorianDate)}>${escapeHTML(localText(config.wedding.gregorianDate, locale))}</span>
        <i aria-hidden="true">✦</i>
        <span ${i18nAttrs(config.wedding.time)}>${escapeHTML(localText(config.wedding.time, locale))}</span>
      </div>
      <div class="action-row action-row--center" data-reveal="group">
        <button class="button button--gold" type="button" data-add-calendar="wedding">${icon('calendar')}<span ${i18nAttrs(config.ui.addCalendar)}>${escapeHTML(localText(config.ui.addCalendar, locale))}</span></button>
        <button class="button button--ghost-light" type="button" data-google-calendar="wedding">${icon('calendar')}<span ${i18nAttrs(config.ui.googleCalendar)}>${escapeHTML(localText(config.ui.googleCalendar, locale))}</span></button>
      </div>
    </div>
  </section>`;
}
