import { escapeHTML, i18nAttrs, localText, whatsappHref } from '../utils/text.js';
import { sectionHeading } from './shared.js';

export function renderRsvp(config, locale) {
  const ui = config.ui;
  const fallback = locale === 'bn' ? 'নমস্কার, বিয়ের নিমন্ত্রণের RSVP জানাতে চাই।' : 'Hello, I would like to RSVP to the wedding invitation.';
  return `<section class="rsvp-section" id="rsvp" aria-labelledby="rsvp-heading">
    <div class="rsvp-flower rsvp-flower--one" aria-hidden="true"></div><div class="rsvp-flower rsvp-flower--two" aria-hidden="true"></div>
    <div class="shell shell--narrow">
      ${sectionHeading(config.wedding.title, ui.rsvpHeading, locale, { id: 'rsvp-heading' })}
      <p class="section-intro" ${i18nAttrs(ui.rsvpIntro)}>${escapeHTML(localText(ui.rsvpIntro, locale))}</p>
      <form class="rsvp-form" data-rsvp-form novalidate>
        <input type="hidden" name="form-name" value="wedding-rsvp">
        <div class="form-grid">
          <label class="field field--wide">
            <span ${i18nAttrs(ui.name)}>${escapeHTML(localText(ui.name, locale))}</span>
            <input type="text" name="name" autocomplete="name" required data-placeholder-bn="আপনার নাম লিখুন" data-placeholder-en="Enter your name" placeholder="আপনার নাম লিখুন">
          </label>
          <label class="field">
            <span ${i18nAttrs(ui.guestCount)}>${escapeHTML(localText(ui.guestCount, locale))}</span>
            <input type="number" name="guests" min="1" max="20" inputmode="numeric" value="1" required>
          </label>
          <fieldset class="field attendance-field">
            <legend ${i18nAttrs(ui.attendance)}>${escapeHTML(localText(ui.attendance, locale))}</legend>
            <label><input type="radio" name="attending" value="yes" checked><span ${i18nAttrs(ui.attendingYes)}>${escapeHTML(localText(ui.attendingYes, locale))}</span></label>
            <label><input type="radio" name="attending" value="no"><span ${i18nAttrs(ui.attendingNo)}>${escapeHTML(localText(ui.attendingNo, locale))}</span></label>
          </fieldset>
          <label class="field field--wide">
            <span ${i18nAttrs(ui.message)}>${escapeHTML(localText(ui.message, locale))}</span>
            <textarea name="message" rows="4" data-placeholder-bn="নবদম্পতির জন্য আপনার বার্তা" data-placeholder-en="Your message for the couple" placeholder="নবদম্পতির জন্য আপনার বার্তা"></textarea>
          </label>
        </div>
        <p class="form-status" data-form-status role="status"></p>
        <div class="action-row action-row--center">
          <button class="button button--primary" type="submit"><span ${i18nAttrs(ui.submitRsvp)}>${escapeHTML(localText(ui.submitRsvp, locale))}</span><span aria-hidden="true">→</span></button>
          <a class="button button--outline" href="${whatsappHref(config.contacts.whatsapp, fallback)}" data-rsvp-whatsapp target="_blank" rel="noopener noreferrer"><span ${i18nAttrs(ui.whatsappRsvp)}>${escapeHTML(localText(ui.whatsappRsvp, locale))}</span></a>
        </div>
      </form>
    </div>
  </section>`;
}
