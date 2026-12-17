import { escapeHTML, i18nAttrs, localNumber, localText } from '../utils/text.js';
import { pictureMarkup } from '../utils/picture.js';
import { sectionHeading } from './shared.js';

function profile(person, side, locale) {
  const photo = {
    src: person.photo,
    webp: person.photoWebp,
    avif: person.photoAvif,
    alt: person.alt,
    width: person.photoWidth,
    height: person.photoHeight,
    responsiveWidths: person.photoResponsiveWidths,
  };
  return `<article class="profile-card profile-card--${side}" data-couple-card="${side}" data-reveal="card">
    <div class="profile-photo mukut-frame" data-image-reveal>
      ${pictureMarkup(photo, { className: 'profile-picture', width: person.photoWidth, height: person.photoHeight, sizes: '(max-width: 760px) 88vw, 42vw', locale })}
      <span class="profile-role" ${i18nAttrs(person.role)}>${escapeHTML(localText(person.role, locale))}</span>
    </div>
    <div class="profile-copy">
      <h3 class="couple-name" ${i18nAttrs(person.name)}>${escapeHTML(localText(person.name, locale))}</h3>
      <p class="profile-profession" ${i18nAttrs(person.profession)}>${escapeHTML(localText(person.profession, locale))}</p>
      <p ${i18nAttrs(person.parents)}>${escapeHTML(localText(person.parents, locale))}</p>
      <p class="profile-address" ${i18nAttrs(person.address)}>${escapeHTML(localText(person.address, locale))}</p>
      <blockquote ${i18nAttrs(person.bio)}>${escapeHTML(localText(person.bio, locale))}</blockquote>
    </div>
  </article>`;
}

export function renderCouple(config, locale) {
  return `<section class="couple-section ornament-section" id="couple" aria-labelledby="couple-heading">
    <div class="shell shell--wide">
      ${sectionHeading(config.wedding.title, config.ui.meetCouple, locale, { id: 'couple-heading' })}
      <div class="couple-grid" data-couple-stage>
        ${profile(config.couple.groom, 'left', locale)}
        <div class="couple-join" aria-hidden="true"><span>✦</span><i></i></div>
        ${profile(config.couple.bride, 'right', locale)}
      </div>
      <div class="story-block" id="story" aria-labelledby="story-heading">
        ${sectionHeading(null, config.ui.ourStory, locale, { id: 'story-heading' })}
        <ol class="story-timeline" data-story-timeline>
          ${config.story.map((item, index) => `<li class="story-item" data-reveal="story">
            <span class="story-node" aria-hidden="true" ${i18nAttrs({ bn: localNumber(index + 1, 'bn'), en: String(index + 1) })}>${localNumber(index + 1, locale)}</span>
            <div>
              <time ${i18nAttrs(item.date)}>${escapeHTML(localText(item.date, locale))}</time>
              <h3 ${i18nAttrs(item.title)}>${escapeHTML(localText(item.title, locale))}</h3>
              <p ${i18nAttrs(item.text)}>${escapeHTML(localText(item.text, locale))}</p>
            </div>
          </li>`).join('')}
          <span class="story-line" data-story-line aria-hidden="true"></span>
        </ol>
      </div>
    </div>
  </section>`;
}
