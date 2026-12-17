import { localText, whatsappHref } from '../utils/text.js';

export function initRsvp(config, root, getLocale) {
  const form = root.querySelector('[data-rsvp-form]');
  const status = form.querySelector('[data-form-status]');
  const fallbackLink = form.querySelector('[data-rsvp-whatsapp]');

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const guests = Number(data.get('guests'));
    const locale = getLocale();

    if (!name) {
      status.textContent = localText(config.ui.requiredName, locale);
      form.elements.name.focus();
      return;
    }
    if (!Number.isInteger(guests) || guests < 1 || guests > 20) {
      status.textContent = localText(config.ui.invalidGuests, locale);
      form.elements.guests.focus();
      return;
    }

    if (!config.rsvp.endpoint) {
      const message = buildWhatsAppMessage(data, config, locale);
      const url = whatsappHref(config.contacts.whatsapp, message);
      fallbackLink.href = url;
      status.textContent = localText(config.ui.rsvpFallback, locale);
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }

    const submit = form.querySelector('[type="submit"]');
    submit.disabled = true;
    try {
      const response = await fetch(config.rsvp.endpoint, {
        method: config.rsvp.method || 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) throw new Error('RSVP request failed');
      status.textContent = localText(config.ui.rsvpSuccess, locale);
      form.reset();
      const { burstPetals } = await import('./confetti.js');
      burstPetals(document.documentElement.dataset.tier);
    } catch {
      const message = buildWhatsAppMessage(data, config, locale);
      fallbackLink.href = whatsappHref(config.contacts.whatsapp, message);
      status.textContent = localText(config.ui.rsvpFallback, locale);
      fallbackLink.focus();
    } finally {
      submit.disabled = false;
    }
  });
}

function buildWhatsAppMessage(data, config, locale) {
  const yes = data.get('attending') === 'yes';
  const attendance = localText(yes ? config.ui.attendingYes : config.ui.attendingNo, locale);
  const message = String(data.get('message') || '').trim();
  return [
    locale === 'bn' ? 'শুভ বিবাহের RSVP' : 'Wedding RSVP',
    `${localText(config.ui.name, locale)}: ${data.get('name')}`,
    `${localText(config.ui.guestCount, locale)}: ${data.get('guests')}`,
    `${localText(config.ui.attendance, locale)}: ${attendance}`,
    message ? `${localText(config.ui.message, locale)}: ${message}` : '',
  ].filter(Boolean).join('\n');
}
