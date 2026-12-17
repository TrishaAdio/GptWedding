import { escapeHTML, i18nAttrs, localText } from '../utils/text.js';

export function renderIntro(config, locale) {
  const ui = config.ui;
  return `<div class="intro-gate" id="intro-gate" role="dialog" aria-modal="true" aria-labelledby="intro-title">
    <div class="intro-loader" aria-hidden="true">
      <svg viewBox="0 0 240 240" class="intro-alpona">
        <path d="M120 24c18 28 18 50 0 67-18-17-18-39 0-67Zm0 67c-31-10-51 0-60 31 31 10 51 0 60-31Zm0 0c31-10 51 0 60 31-31 10-51 0-60-31Zm0 0c-10 31 0 51 31 60 10-31 0-51-31-60Zm0 0c10 31 0 51-31 60-10-31 0-51 31-60Zm-62 82c42-21 82-20 122 2M42 202c50-17 102-17 156 0"/>
      </svg>
      <span ${i18nAttrs(ui.loading)}>${escapeHTML(localText(ui.loading, locale))}</span>
    </div>
    <div class="gate-door gate-door--left" aria-hidden="true"><div class="gate-carving"></div></div>
    <div class="gate-door gate-door--right" aria-hidden="true"><div class="gate-carving"></div></div>
    <div class="intro-content">
      <p class="religion-line" ${i18nAttrs(config.religion.header)}>${escapeHTML(localText(config.religion.header, locale))}</p>
      <div class="intro-seal" aria-hidden="true"><span>শ্রী</span></div>
      <p class="intro-monogram" aria-hidden="true">অ <i>·</i> ঋ</p>
      <h1 id="intro-title" class="intro-title" ${i18nAttrs(ui.tapToOpen)}>${escapeHTML(localText(ui.tapToOpen, locale))}</h1>
      ${config.privacy.password ? `<label class="intro-password">
        <span ${i18nAttrs(ui.passwordLabel)}>${escapeHTML(localText(ui.passwordLabel, locale))}</span>
        <input type="password" data-intro-password aria-describedby="intro-password-error" autocomplete="current-password" data-placeholder-bn="${escapeHTML(ui.passwordPlaceholder.bn)}" data-placeholder-en="${escapeHTML(ui.passwordPlaceholder.en)}" placeholder="${escapeHTML(localText(ui.passwordPlaceholder, locale))}">
      </label>
      <p class="intro-password-error" id="intro-password-error" data-password-error role="alert"></p>` : ''}
      <button class="open-invitation button button--gold" type="button" data-open-invitation>
        <span ${i18nAttrs(ui.open)}>${escapeHTML(localText(ui.open, locale))}</span>
        <span class="button-arrow" aria-hidden="true">↓</span>
      </button>
      <label class="music-consent">
        <input type="checkbox" data-intro-music>
        <span class="checkmark" aria-hidden="true"></span>
        <span ${i18nAttrs(ui.openWithMusic)}>${escapeHTML(localText(ui.openWithMusic, locale))}</span>
      </label>
      <button class="intro-skip" type="button" data-open-invitation ${i18nAttrs(ui.skipIntro)}>${escapeHTML(localText(ui.skipIntro, locale))}</button>
    </div>
  </div>`;
}
