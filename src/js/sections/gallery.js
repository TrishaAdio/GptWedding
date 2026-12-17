import { escapeHTML, i18nAttrs, localText } from '../utils/text.js';
import { pictureMarkup } from '../utils/picture.js';
import { sectionHeading } from './shared.js';

export function renderGallery(config, locale) {
  return `<section class="gallery-section ornament-section" id="gallery" aria-labelledby="gallery-heading">
    <div class="shell shell--wide">
      ${sectionHeading(config.wedding.title, config.ui.galleryHeading, locale, { id: 'gallery-heading' })}
      <div class="gallery-grid" data-gallery>
        ${config.gallery.map((photo, index) => {
          const lqipUrl = new URL(photo.lqip, document.baseURI).href;
          return `<button class="gallery-item gallery-item--${(index % 4) + 1}" type="button" data-gallery-index="${index}" data-reveal="image" data-aria-bn="${escapeHTML(config.ui.openPhoto.bn)} ${index + 1}" data-aria-en="${escapeHTML(config.ui.openPhoto.en)} ${index + 1}" aria-label="${escapeHTML(localText(config.ui.openPhoto, locale))} ${index + 1}" style="--lqip:url('${escapeHTML(lqipUrl)}')">
          ${pictureMarkup(photo, { className: 'gallery-picture', width: photo.width, height: photo.height, sizes: '(max-width: 640px) 92vw, (max-width: 1000px) 46vw, 30vw', locale })}
          <span class="gallery-number" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
        </button>`;
        }).join('')}
      </div>
    </div>
  </section>`;
}
