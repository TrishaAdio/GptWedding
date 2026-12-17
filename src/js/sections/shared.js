import { escapeHTML, i18nAttrs, localText } from '../utils/text.js';

export function sectionHeading(kicker, heading, locale = 'bn', options = {}) {
  const id = options.id ? ` id="${escapeHTML(options.id)}"` : '';
  return `<header class="section-heading ${options.light ? 'section-heading--light' : ''}" data-reveal="heading">
    ${kicker ? `<p class="section-kicker" ${i18nAttrs(kicker)}>${escapeHTML(localText(kicker, locale))}</p>` : ''}
    <h2${id} class="display-title"><span class="text-mask"><span ${i18nAttrs(heading)}>${escapeHTML(localText(heading, locale))}</span></span></h2>
    <span class="heading-ornament" aria-hidden="true"><i></i><b></b><i></i></span>
  </header>`;
}
