import { escapeHTML, i18nAttrs, localText } from '../utils/text.js';
import { pictureMarkup } from '../utils/picture.js';

export function renderHero(config, locale) {
  const { groom, bride, heroPhoto } = config.couple;
  return `<section class="hero section--dark" id="hero" aria-labelledby="hero-title">
    <div class="hero-media" data-parallax="0.08">
      ${pictureMarkup(heroPhoto, { className: 'hero-picture', loading: 'eager', fetchPriority: 'high', width: heroPhoto.width, height: heroPhoto.height, sizes: '100vw', locale })}
      <div class="hero-scrim"></div>
    </div>
    <div class="hero-depth hero-depth--back" data-parallax="0.03" aria-hidden="true"></div>
    <div class="hero-depth hero-depth--front" data-parallax="0.14" aria-hidden="true">
      <i class="floating-petal p1"></i><i class="floating-petal p2"></i><i class="floating-petal p3"></i><i class="floating-petal p4"></i>
    </div>
    <div class="hero-content shell">
      <p class="guest-greeting" id="guest-greeting" hidden></p>
      <p class="religion-line hero-religion" data-hero-line ${i18nAttrs(config.religion.header)}>${escapeHTML(localText(config.religion.header, locale))}</p>
      <div class="hero-title-wrap">
        <img class="chalchitra" src="./media/motifs/chalchitra.svg" width="800" height="440" alt="" aria-hidden="true">
        <p class="hero-overline" data-hero-line ${i18nAttrs(config.wedding.title)}>${escapeHTML(localText(config.wedding.title, locale))}</p>
        <h1 class="hero-title" id="hero-title">
          <span class="name-line text-mask"><span class="couple-name" data-hero-name ${i18nAttrs(groom.name)}>${escapeHTML(localText(groom.name, locale))}</span></span>
          <span class="name-join" aria-hidden="true"><i></i><b>ও</b><i></i></span>
          <span class="name-line text-mask"><span class="couple-name" data-hero-name ${i18nAttrs(bride.name)}>${escapeHTML(localText(bride.name, locale))}</span></span>
        </h1>
      </div>
      <div class="hero-date" data-hero-line>
        <p class="date-display" ${i18nAttrs(config.wedding.gregorianDate)}>${escapeHTML(localText(config.wedding.gregorianDate, locale))}</p>
        <span aria-hidden="true">✦</span>
        <p ${i18nAttrs(config.wedding.bengaliDate)}>${escapeHTML(localText(config.wedding.bengaliDate, locale))}</p>
      </div>
      <a class="scroll-cue" href="#invitation" data-hero-line>
        <span ${i18nAttrs(config.ui.scroll)}>${escapeHTML(localText(config.ui.scroll, locale))}</span>
        <i aria-hidden="true"><b></b></i>
      </a>
    </div>
    <canvas class="petal-canvas" data-petal-canvas aria-hidden="true"></canvas>
  </section>`;
}
