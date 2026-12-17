import { escapeHTML, i18nAttrs, localText, mapsHref, telHref } from '../utils/text.js';
import { icon } from '../utils/icons.js';
import { sectionHeading } from './shared.js';

export function renderVenue(config, locale) {
  const ui = config.ui;
  return `<section class="venue-section section--dark" id="venue" aria-labelledby="venue-heading">
    <div class="shell shell--wide">
      ${sectionHeading(config.wedding.title, ui.venueHeading, locale, { id: 'venue-heading', light: true })}
      <div class="venue-tabs" role="tablist" aria-label="${escapeHTML(localText(ui.venueHeading, locale))}">
        ${config.events.map((event) => `<button class="venue-tab" id="tab-${event.id}" type="button" role="tab" aria-selected="${event.id === 'wedding'}" aria-controls="panel-${event.id}" tabindex="${event.id === 'wedding' ? '0' : '-1'}" data-venue-tab="${event.id}" ${i18nAttrs(event.title)}>${escapeHTML(localText(event.title, locale))}</button>`).join('')}
      </div>
      <div class="venue-panels">
        ${config.events.map((event) => renderVenuePanel(event, config, locale)).join('')}
      </div>
    </div>
  </section>`;
}

function renderVenuePanel(event, config, locale) {
  const active = event.id === 'wedding';
  const ui = config.ui;
  const destination = mapsHref(event.coords, `${localText(event.venue, locale)}, ${localText(event.address, locale)}`);
  const details = active ? `<div class="venue-details-grid">
      <div><span class="detail-icon">${icon('map')}</span><p><strong ${i18nAttrs(ui.landmark)}>${escapeHTML(localText(ui.landmark, locale))}</strong><span ${i18nAttrs(config.venue.landmark)}>${escapeHTML(localText(config.venue.landmark, locale))}</span></p></div>
      <div><span class="detail-icon parking-icon" aria-hidden="true">P</span><p><strong ${i18nAttrs(ui.parking)}>${escapeHTML(localText(ui.parking, locale))}</strong><span ${i18nAttrs(config.venue.parking)}>${escapeHTML(localText(config.venue.parking, locale))}</span></p></div>
      <div><span class="detail-icon transport-icon" aria-hidden="true">↗</span><p><strong ${i18nAttrs(ui.transport)}>${escapeHTML(localText(ui.transport, locale))}</strong><span ${i18nAttrs(config.venue.transport)}>${escapeHTML(localText(config.venue.transport, locale))}</span></p></div>
    </div>` : '';
  const map = active ? `<div class="map-frame" data-map-root data-lat="${config.venue.lat}" data-lng="${config.venue.lng}">
      <div class="map-facade">
        <div class="map-grid" aria-hidden="true"><i></i><i></i><i></i><i></i><span>${icon('map')}</span></div>
        <div class="map-facade-copy">
          <strong ${i18nAttrs(config.venue.name)}>${escapeHTML(localText(config.venue.name, locale))}</strong>
          <span ${i18nAttrs(config.venue.address)}>${escapeHTML(localText(config.venue.address, locale))}</span>
          <button class="button button--gold" type="button" data-load-map>${icon('map')}<span ${i18nAttrs(ui.showMap)}>${escapeHTML(localText(ui.showMap, locale))}</span></button>
        </div>
      </div>
      <div class="map-embed" data-map-embed></div>
    </div>` : '';
  const placeholder = active && config.venue.coordinatesArePlaceholder
    ? `<p class="map-warning" ${i18nAttrs(ui.mapPlaceholder)}>${escapeHTML(localText(ui.mapPlaceholder, locale))}</p>`
    : '';

  return `<div class="venue-panel" id="panel-${event.id}" role="tabpanel" aria-labelledby="tab-${event.id}" ${active ? '' : 'hidden'} data-venue-panel="${event.id}">
    <div class="venue-layout ${active ? '' : 'venue-layout--compact'}">
      <div class="venue-copy" data-reveal="card">
        <p class="venue-date" ${i18nAttrs(event.date)}>${escapeHTML(localText(event.date, locale))}</p>
        <h3 ${i18nAttrs(event.venue)}>${escapeHTML(localText(event.venue, locale))}</h3>
        <address ${i18nAttrs(event.address)}>${escapeHTML(localText(event.address, locale))}</address>
        ${details}
        ${placeholder}
        <div class="action-row">
          <a class="button button--gold" href="${escapeHTML(destination)}" target="_blank" rel="noopener noreferrer">${icon('map')}<span ${i18nAttrs(active ? ui.openMaps : ui.directions)}>${escapeHTML(localText(active ? ui.openMaps : ui.directions, locale))}</span></a>
          ${active ? `<button class="button button--ghost-light" type="button" data-copy-address>${icon('copy')}<span ${i18nAttrs(ui.copyAddress)}>${escapeHTML(localText(ui.copyAddress, locale))}</span></button>
          <a class="button button--ghost-light" href="${telHref(config.venue.phone)}">${icon('phone')}<span ${i18nAttrs(ui.callVenue)}>${escapeHTML(localText(ui.callVenue, locale))}</span></a>` : ''}
        </div>
      </div>
      ${map}
    </div>
  </div>`;
}
