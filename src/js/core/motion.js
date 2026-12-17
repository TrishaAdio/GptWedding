export async function initMotion(root, frameLoop, quality) {
  if (quality.tier !== 'high' || matchMedia('(prefers-reduced-motion: reduce)').matches) return null;

  const [{ gsap }, { ScrollTrigger }, lenisModule, petalsModule] = await Promise.all([
    import('gsap'),
    import('gsap/ScrollTrigger'),
    import('lenis'),
    import('./petals.js'),
  ]);
  if (quality.tier !== 'high') return null;

  gsap.registerPlugin(ScrollTrigger);
  gsap.ticker.lagSmoothing(0);
  frameLoop.adoptGsapTicker(gsap.ticker);

  const Lenis = lenisModule.default;
  const lenis = new Lenis({
    duration: 1.05,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    syncTouch: false,
    anchors: true,
  });
  const lenisTick = (seconds) => lenis.raf(seconds * 1000);
  gsap.ticker.add(lenisTick);
  lenis.on('scroll', ScrollTrigger.update);

  const heroTimeline = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } });
  heroTimeline
    .from('[data-hero-line]', { opacity: 0, y: 22, duration: .7, stagger: .08 })
    .from('[data-hero-name]', { yPercent: 115, duration: 1, stagger: .12 }, '-=.42')
    .from('.chalchitra', { opacity: 0, scale: .92, duration: 1.1 }, '-=.85');

  const playHero = () => heroTimeline.play(0);
  if (document.body.classList.contains('intro-complete')) playHero();
  else document.addEventListener('introopened', playHero, { once: true });

  const desktop = matchMedia('(min-width: 48rem)').matches;
  const card = root.querySelector('[data-patri-card]');
  if (desktop) {
    gsap.timeline({
      scrollTrigger: {
        trigger: '[data-invitation-stage]',
        start: 'top 12%',
        end: '+=115%',
        scrub: .6,
        pin: true,
        anticipatePin: 1,
      },
    })
      .to('.patri-front', { rotateY: -178, duration: 1, ease: 'none' }, 0)
      .to('.patri-inside', { opacity: 1, xPercent: 0, scale: 1, duration: .65, ease: 'none' }, .25);
  } else {
    card?.classList.add('is-revealed');
  }

  gsap.utils.toArray('[data-parallax]').forEach((layer) => {
    const speed = Number(layer.dataset.parallax || .08);
    gsap.to(layer, {
      yPercent: speed * 100,
      ease: 'none',
      scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true },
    });
  });

  if (desktop) {
    gsap.fromTo('[data-couple-card="left"]', { xPercent: -10 }, { xPercent: 0, ease: 'none', scrollTrigger: { trigger: '[data-couple-stage]', start: 'top 80%', end: 'center 45%', scrub: .7 } });
    gsap.fromTo('[data-couple-card="right"]', { xPercent: 10 }, { xPercent: 0, ease: 'none', scrollTrigger: { trigger: '[data-couple-stage]', start: 'top 80%', end: 'center 45%', scrub: .7 } });
  }
  gsap.fromTo('[data-story-line]', { scaleY: 0 }, { scaleY: 1, transformOrigin: 'top', ease: 'none', scrollTrigger: { trigger: '[data-story-timeline]', start: 'top 75%', end: 'bottom 65%', scrub: .5 } });

  const petals = petalsModule.initPetals(root.querySelector('[data-petal-canvas]'), frameLoop);
  const tiltCleanup = initTilt(root, frameLoop);

  let resizeTimer;
  const refresh = () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => ScrollTrigger.refresh(), 180);
  };
  addEventListener('resize', refresh, { passive: true });
  addEventListener('orientationchange', refresh, { passive: true });

  const destroy = () => {
    lenis.destroy();
    gsap.ticker.remove(lenisTick);
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill(true));
    heroTimeline.kill();
    petals.destroy();
    tiltCleanup();
    card?.classList.add('is-revealed');
    gsap.set('[data-parallax], [data-couple-card], [data-story-line], .patri-front, .patri-inside', { clearProps: 'transform,opacity' });
    removeEventListener('resize', refresh);
    removeEventListener('orientationchange', refresh);
  };

  const onQuality = (event) => {
    if (event.detail.tier !== 'high') {
      destroy();
      document.removeEventListener('qualitychange', onQuality);
    }
  };
  document.addEventListener('qualitychange', onQuality);
  return { destroy };
}

function initTilt(root, frameLoop) {
  if (!matchMedia('(pointer: fine)').matches) return () => {};
  const cards = [...root.querySelectorAll('.profile-photo')];
  const states = new Map();
  cards.forEach((card) => {
    const state = { x: 0, y: 0, active: false, dirty: false };
    states.set(card, state);
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      state.x = ((event.clientX - rect.left) / rect.width - .5) * 7;
      state.y = ((event.clientY - rect.top) / rect.height - .5) * -7;
      state.active = true;
      state.dirty = true;
    }, { passive: true });
    card.addEventListener('pointerleave', () => {
      state.x = 0;
      state.y = 0;
      state.active = false;
      state.dirty = true;
    }, { passive: true });
  });
  const unsubscribe = frameLoop.add(() => {
    states.forEach((state, card) => {
      if (!state.dirty) return;
      state.dirty = false;
      card.style.transform = `perspective(900px) rotateX(${state.y}deg) rotateY(${state.x}deg)`;
      card.style.transition = state.active ? 'transform .12s ease-out' : 'transform .55s cubic-bezier(.22,1,.36,1)';
    });
  });
  return () => {
    unsubscribe();
    cards.forEach((card) => { card.style.transform = ''; card.style.transition = ''; });
  };
}
