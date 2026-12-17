import { escapeHTML, i18nAttrs, localText, telHref } from '../utils/text.js';
import { icon } from '../utils/icons.js';

export function renderFooter(config, locale) {
  const contacts = [config.contacts.groomFamily, config.contacts.brideFamily];
  return `<footer class="site-footer section--dark" id="contact">
    <div class="footer-arch" aria-hidden="true"></div>
    <div class="shell shell--narrow">
      <p class="religion-line" ${i18nAttrs(config.religion.header)}>${escapeHTML(localText(config.religion.header, locale))}</p>
      <div class="footer-monogram" aria-hidden="true"><span>অ</span><i>✦</i><span>ঋ</span></div>
      <p class="closing-line" ${i18nAttrs(config.closing)}>${escapeHTML(localText(config.closing, locale))}</p>
      <p class="footer-hosts" ${i18nAttrs(config.family.hosts)}>${escapeHTML(localText(config.family.hosts, locale))}</p>
      <div class="footer-contacts" aria-label="${escapeHTML(localText(config.ui.contacts, locale))}">
        ${contacts.map((contact) => `<a href="${telHref(contact.phone)}">${icon('phone')}<span><small ${i18nAttrs(contact.label)}>${escapeHTML(localText(contact.label, locale))}</small><strong ${i18nAttrs(contact.name)}>${escapeHTML(localText(contact.name, locale))}</strong><em>${escapeHTML(contact.phone)}</em></span></a>`).join('')}
      </div>
      <div class="footer-bottom">
        <p ${i18nAttrs(config.ui.madeWith)}>${escapeHTML(localText(config.ui.madeWith, locale))}</p>
        <a class="back-to-top" href="#hero"><span ${i18nAttrs(config.ui.backToTop)}>${escapeHTML(localText(config.ui.backToTop, locale))}</span><i aria-hidden="true">↑</i></a>
      </div>
    </div>
  </footer>`;
}
