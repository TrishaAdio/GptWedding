export function initReveals(root) {
  const revealItems = [...root.querySelectorAll('[data-reveal]')];
  if (!('IntersectionObserver' in window)) {
    revealItems.forEach((element) => element.classList.add('is-visible'));
    root.querySelector('[data-patri-card]')?.classList.add('is-revealed');
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8%', threshold: 0.12 });

  revealItems.forEach((element) => observer.observe(element));

  const card = root.querySelector('[data-patri-card]');
  const cardObserver = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && document.documentElement.dataset.tier !== 'high') {
      card.classList.add('is-revealed');
      cardObserver.disconnect();
    }
  }, { threshold: 0.38 });
  if (card) cardObserver.observe(card);

  document.addEventListener('qualitychange', (event) => {
    if (event.detail.tier !== 'high') card?.classList.add('is-revealed');
  });

  const hero = root.querySelector('#hero');
  const pill = root.querySelector('[data-countdown-pill]');
  const heroObserver = new IntersectionObserver(([entry]) => {
    pill?.classList.toggle('is-visible', !entry.isIntersecting);
  }, { threshold: 0.05 });
  if (hero && pill) heroObserver.observe(hero);

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => entry.target.classList.toggle('is-in-view', entry.isIntersecting));
  }, { rootMargin: '20% 0px' });
  root.querySelectorAll('main > section').forEach((section) => sectionObserver.observe(section));
}
