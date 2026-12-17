import { escapeHTML, i18nAttrs, localNumber, localText, mapsHref } from '../utils/text.js';
import { icon } from '../utils/icons.js';
import { sectionHeading } from './shared.js';

export function renderEvents(config, locale) {
  return `<section class="events-section lal-paar-section" id="events" aria-labelledby="events-heading">
    <div class="lal-paar lal-paar--top" aria-hidden="true"></div>
    <div class="shell">
      ${sectionHeading(config.wedding.title, config.ui.eventsHeading, locale, { id: 'events-heading' })}
      <div class="events-timeline">
        <span class="events-line" aria-hidden="true"></span>
        ${config.events.map((event, index) => {
          const destination = mapsHref(event.coords, `${localText(event.venue, locale)}, ${localText(event.address, locale)}`);
          return `<article class="event-card" data-event-id="${escapeHTML(event.id)}" data-event-start="${escapeHTML(event.start)}" data-reveal="event">
            <div class="event-index" aria-hidden="true" ${i18nAttrs({ bn: localNumber(String(index + 1).padStart(2, '0'), 'bn'), en: String(index + 1).padStart(2, '0') })}>${localNumber(String(index + 1).padStart(2, '0'), locale)}</div>
            <div class="event-icon">${icon(event.icon)}</div>
            <div class="event-copy">
              <span class="next-badge" data-next-badge hidden ${i18nAttrs(config.ui.nextUp)}>${escapeHTML(localText(config.ui.nextUp, locale))}</span>
              <h3 ${i18nAttrs(event.title)}>${escapeHTML(localText(event.title, locale))}</h3>
              <p class="event-date"><strong ${i18nAttrs(event.date)}>${escapeHTML(localText(event.date, locale))}</strong><span ${i18nAttrs(event.bengaliDate)}>${escapeHTML(localText(event.bengaliDate, locale))}</span></p>
              <p class="event-time" ${i18nAttrs(event.time)}>${escapeHTML(localText(event.time, locale))}</p>
              <p class="event-venue" ${i18nAttrs(event.venue)}>${escapeHTML(localText(event.venue, locale))}</p>
              <p ${i18nAttrs(event.note)}>${escapeHTML(localText(event.note, locale))}</p>
              <p class="dress-code"><span ${i18nAttrs(config.ui.dressCode)}>${escapeHTML(localText(config.ui.dressCode, locale))}</span><strong ${i18nAttrs(event.dressCode)}>${escapeHTML(localText(event.dressCode, locale))}</strong></p>
              <div class="event-actions">
                <a class="text-link" href="${escapeHTML(destination)}" target="_blank" rel="noopener noreferrer">${icon('map')}<span ${i18nAttrs(config.ui.directions)}>${escapeHTML(localText(config.ui.directions, locale))}</span></a>
                <button class="text-link" type="button" data-add-calendar="${escapeHTML(event.id)}">${icon('calendar')}<span ${i18nAttrs(config.ui.addCalendar)}>${escapeHTML(localText(config.ui.addCalendar, locale))}</span></button>
              </div>
            </div>
          </article>`;
        }).join('')}
      </div>
    </div>
    <div class="lal-paar lal-paar--bottom" aria-hidden="true"></div>
  </section>`;
}
