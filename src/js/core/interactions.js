import { localText } from '../utils/text.js';

export function initInteractions(config, root, frameLoop, getLocale) {
  root.addEventListener('click', async (event) => {
    const calendarButton = event.target.closest('[data-add-calendar]');
    if (calendarButton) {
      const { downloadEventICS } = await import('../sections/calendar.js');
      downloadEventICS(config, calendarButton.dataset.addCalendar, getLocale());
      return;
    }

    const googleButton = event.target.closest('[data-google-calendar]');
    if (googleButton) {
      event.preventDefault();
      const popup = window.open('about:blank', '_blank');
      const { getGoogleCalendarUrl } = await import('../sections/calendar.js');
      const url = getGoogleCalendarUrl(config, googleButton.dataset.googleCalendar, getLocale());
      if (popup) popup.location.href = url;
      else window.location.href = url;
    }
  });

  initPersonalisation(config, root, getLocale);
  initHaptics(root);
  initCursor(root, frameLoop);
  initImageStates(root);
}

function initPersonalisation(config, root, getLocale) {
  const value = new URLSearchParams(location.search).get(config.personalisation.queryParam)?.trim().slice(0, 60);
  const greeting = root.querySelector('#guest-greeting');
  if (!value || !greeting) return;
  const update = () => {
    const template = config.personalisation.greeting[getLocale()];
    greeting.textContent = template(value);
    greeting.hidden = false;
  };
  update();
  document.addEventListener('localechange', update);
}

function initHaptics(root) {
  if (!('vibrate' in navigator)) return;
  root.addEventListener('pointerup', (event) => {
    if (event.pointerType === 'mouse') return;
    if (event.target.closest('button, .button, a[href]')) navigator.vibrate(10);
  }, { passive: true });
}

function initCursor(root, frameLoop) {
  if (!matchMedia('(pointer: fine) and (min-width: 64rem)').matches) return;
  const cursor = root.querySelector('.custom-cursor');
  let x = -100;
  let y = -100;
  let dirty = false;
  document.addEventListener('pointermove', (event) => {
    x = event.clientX;
    y = event.clientY;
    dirty = true;
    cursor.classList.add('is-visible');
  }, { passive: true });
  document.addEventListener('pointerover', (event) => cursor.classList.toggle('is-active', Boolean(event.target.closest('a,button,[role="button"]'))), { passive: true });
  frameLoop.add(() => {
    if (!dirty) return;
    dirty = false;
    cursor.style.transform = `translate3d(${x}px,${y}px,0) translate3d(-50%,-50%,0)`;
  });
}

function initImageStates(root) {
  root.querySelectorAll('img[loading="lazy"]').forEach((image) => {
    const loaded = () => image.closest('picture')?.classList.add('is-loaded');
    if (image.complete) loaded();
    else image.addEventListener('load', loaded, { once: true });
  });
}
