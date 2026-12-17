export function initGallery(config, root, getLocale) {
  const gallery = root.querySelector('[data-gallery]');
  if (!gallery) return;
  let lightbox;

  gallery.addEventListener('click', async (event) => {
    const item = event.target.closest('[data-gallery-index]');
    if (!item) return;
    if (!lightbox) {
      const module = await import('./lightbox.js');
      lightbox = module.createLightbox(config.gallery, config.ui, getLocale);
    }
    lightbox.open(Number(item.dataset.galleryIndex), item);
  });
}
