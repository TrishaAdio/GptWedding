import '../../styles/lightbox.css';
import { icon } from '../utils/icons.js';
import { localText } from '../utils/text.js';

export function createLightbox(photos, ui, getLocale) {
  const dialog = document.createElement('div');
  dialog.className = 'lightbox';
  dialog.setAttribute('role', 'dialog');
  dialog.setAttribute('aria-modal', 'true');
  dialog.hidden = true;

  const figure = document.createElement('figure');
  figure.className = 'lightbox-figure';
  const picture = document.createElement('picture');
  const avif = document.createElement('source');
  avif.type = 'image/avif';
  const webp = document.createElement('source');
  webp.type = 'image/webp';
  const image = document.createElement('img');
  image.decoding = 'async';
  const caption = document.createElement('figcaption');
  caption.className = 'lightbox-caption';
  picture.append(avif, webp, image);
  figure.append(picture, caption);

  const close = control('lightbox-close', 'close');
  const previous = control('lightbox-prev', 'chevron');
  const next = control('lightbox-next', 'chevron');
  dialog.append(figure, close, previous, next);
  document.body.append(dialog);

  let index = 0;
  let trigger = null;
  let startX = 0;

  function control(className, iconName) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `lightbox-control ${className}`;
    button.innerHTML = icon(iconName);
    return button;
  }

  function show(nextIndex, direction = 0) {
    index = (nextIndex + photos.length) % photos.length;
    const photo = photos[index];
    image.style.opacity = '0';
    image.style.transform = `translate3d(${direction * 2}rem,0,0)`;
    avif.srcset = photo.avif;
    webp.srcset = photo.webp;
    image.src = photo.src;
    image.alt = localText(photo.alt, getLocale());
    caption.textContent = `${localText(photo.alt, getLocale())} · ${index + 1}/${photos.length}`;
    requestAnimationFrame(() => {
      image.style.opacity = '1';
      image.style.transform = 'translate3d(0,0,0)';
    });
    preload(photos[(index + 1) % photos.length]);
    preload(photos[(index - 1 + photos.length) % photos.length]);
    updateLabels();
  }

  function open(nextIndex, source) {
    trigger = source;
    dialog.hidden = false;
    document.body.classList.add('is-locked');
    show(nextIndex);
    requestAnimationFrame(() => dialog.classList.add('is-open'));
    close.focus();
  }

  function closeDialog() {
    dialog.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    setTimeout(() => dialog.hidden = true, 250);
    trigger?.focus();
  }

  function updateLabels() {
    close.setAttribute('aria-label', localText(ui.close, getLocale()));
    previous.setAttribute('aria-label', localText(ui.previous, getLocale()));
    next.setAttribute('aria-label', localText(ui.next, getLocale()));
  }

  close.addEventListener('click', closeDialog);
  previous.addEventListener('click', () => show(index - 1, -1));
  next.addEventListener('click', () => show(index + 1, 1));
  figure.addEventListener('pointerdown', (event) => { startX = event.clientX; }, { passive: true });
  figure.addEventListener('pointerup', (event) => {
    const distance = event.clientX - startX;
    if (Math.abs(distance) > 48) show(index + (distance < 0 ? 1 : -1), distance < 0 ? 1 : -1);
  }, { passive: true });
  dialog.addEventListener('click', (event) => { if (event.target === dialog) closeDialog(); });
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeDialog();
    if (event.key === 'ArrowLeft') show(index - 1, -1);
    if (event.key === 'ArrowRight') show(index + 1, 1);
    if (event.key === 'Tab') trapFocus(event, [close, previous, next]);
  });
  document.addEventListener('localechange', () => show(index));

  updateLabels();
  return { open, close: closeDialog };
}

function preload(photo) {
  const image = new Image();
  image.src = photo.webp || photo.src;
}

function trapFocus(event, controls) {
  const first = controls[0];
  const last = controls[controls.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}
