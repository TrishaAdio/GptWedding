import { escapeHTML, i18nAttrs, localText } from '../utils/text.js';
import { icon } from '../utils/icons.js';

export function renderChrome(config, locale) {
  const ui = config.ui;
  return `<header class="site-chrome" data-site-chrome>
      <a class="site-mark" href="#hero" aria-label="${escapeHTML(localText(config.wedding.title, locale))}">
        <span aria-hidden="true">অ<span>ঋ</span></span>
      </a>
      <div class="chrome-actions">
        <button class="chrome-button language-toggle" type="button" data-locale-toggle aria-pressed="false" data-aria-bn="${escapeHTML(ui.languageLabel.bn)}" data-aria-en="${escapeHTML(ui.languageLabel.en)}" aria-label="${escapeHTML(localText(ui.languageLabel, locale))}">
          <span ${i18nAttrs(ui.language)}>${escapeHTML(localText(ui.language, locale))}</span>
        </button>
        <button class="chrome-button icon-button" type="button" data-theme-toggle aria-pressed="false" data-aria-bn="${escapeHTML(ui.theme.bn)}" data-aria-en="${escapeHTML(ui.theme.en)}" aria-label="${escapeHTML(localText(ui.theme, locale))}">
          <span data-theme-icon aria-hidden="true">${icon('moon')}</span>
        </button>
      </div>
    </header>
    <div class="floating-tools" data-floating-tools>
      <a class="countdown-pill" href="#countdown" data-countdown-pill aria-label="${escapeHTML(localText(ui.countdownHeading, locale))}">
        <span class="countdown-pill__dot" aria-hidden="true"></span>
        <strong data-pill-days>—</strong>
        <span ${i18nAttrs(ui.countdownLabels.days)}>${escapeHTML(localText(ui.countdownLabels.days, locale))}</span>
      </a>
      <button class="music-button icon-button" type="button" data-music-toggle data-aria-bn="${escapeHTML(ui.musicOff.bn)}" data-aria-en="${escapeHTML(ui.musicOff.en)}" aria-label="${escapeHTML(localText(ui.musicOff, locale))}">
        <span data-music-icon aria-hidden="true">${icon('music')}</span>
        <span class="music-bars" aria-hidden="true"><i></i><i></i><i></i></span>
      </button>
    </div>
    <div class="custom-cursor" aria-hidden="true"><span></span></div>`;
}
