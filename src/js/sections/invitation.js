import { escapeHTML, i18nAttrs, localText, whatsappHref } from '../utils/text.js';
import { icon } from '../utils/icons.js';
import { sectionHeading } from './shared.js';

export function renderInvitation(config, locale) {
  const ui = config.ui;
  const shareMessage = locale === 'bn'
    ? `অর্ণব ও ঋতুপর্ণার শুভ বিবাহে সাদর আমন্ত্রণ। ${config.meta.siteUrl}`
    : `You are warmly invited to Arnab and Rituparna's wedding. ${config.meta.siteUrl}`;

  return `<section class="invitation-section ornament-section" id="invitation" aria-labelledby="invitation-heading">
    <div class="section-fringe section-fringe--top" aria-hidden="true"></div>
    <div class="shell">
      ${sectionHeading(config.wedding.title, ui.invitationHeading, locale, { id: 'invitation-heading' })}
      <p class="section-intro" ${i18nAttrs(ui.invitationHint)}>${escapeHTML(localText(ui.invitationHint, locale))}</p>
      <div class="invitation-stage" data-invitation-stage>
        <article class="patri-card" data-patri-card>
          <div class="patri-front">
            <img src="./media/motifs/kalka-corner.svg" alt="" width="240" height="240" aria-hidden="true">
            <p class="religion-line" ${i18nAttrs(config.religion.header)}>${escapeHTML(localText(config.religion.header, locale))}</p>
            <p class="patri-label" ${i18nAttrs(ui.invitationFront)}>${escapeHTML(localText(ui.invitationFront, locale))}</p>
            <div class="patri-monogram" aria-hidden="true"><span>অ</span><i>ও</i><span>ঋ</span></div>
            <p class="patri-date" ${i18nAttrs(config.wedding.bengaliDate)}>${escapeHTML(localText(config.wedding.bengaliDate, locale))}</p>
          </div>
          <div class="patri-inside">
            <div class="patri-inside__ornament" aria-hidden="true"></div>
            <p class="religion-line" ${i18nAttrs(config.religion.header)}>${escapeHTML(localText(config.religion.header, locale))}</p>
            <p class="invitation-copy" ${i18nAttrs(config.family.invitation)}>${escapeHTML(localText(config.family.invitation, locale))}</p>
            <div class="patri-couple">
              <strong class="couple-name" ${i18nAttrs(config.couple.groom.name)}>${escapeHTML(localText(config.couple.groom.name, locale))}</strong>
              <span aria-hidden="true">ও</span>
              <strong class="couple-name" ${i18nAttrs(config.couple.bride.name)}>${escapeHTML(localText(config.couple.bride.name, locale))}</strong>
            </div>
            <p class="patri-hosts" ${i18nAttrs(config.family.hosts)}>${escapeHTML(localText(config.family.hosts, locale))}</p>
          </div>
        </article>
      </div>
      <div class="action-row" data-reveal="group">
        <button class="button button--primary" type="button" data-download-card>${icon('download')}<span ${i18nAttrs(ui.downloadCard)}>${escapeHTML(localText(ui.downloadCard, locale))}</span></button>
        <button class="button button--outline" type="button" data-print-card>${icon('download')}<span ${i18nAttrs(ui.printCard)}>${escapeHTML(localText(ui.printCard, locale))}</span></button>
        <a class="button button--outline" href="${whatsappHref(config.contacts.whatsapp, shareMessage)}" data-share-whatsapp target="_blank" rel="noopener noreferrer">${icon('share')}<span ${i18nAttrs(ui.shareWhatsApp)}>${escapeHTML(localText(ui.shareWhatsApp, locale))}</span></a>
      </div>
    </div>
    <div class="section-fringe section-fringe--bottom" aria-hidden="true"></div>
  </section>`;
}
