export function initIntro(root, audioController, config) {
  const gate = root.querySelector('#intro-gate');
  const consent = gate.querySelector('[data-intro-music]');
  const passwordInput = gate.querySelector('[data-intro-password]');
  const passwordError = gate.querySelector('[data-password-error]');
  const outside = [
    root.querySelector('main'),
    root.querySelector('footer'),
    root.querySelector('[data-site-chrome]'),
    root.querySelector('[data-floating-tools]'),
  ].filter(Boolean);
  let opened = false;

  document.body.classList.add('is-locked');
  outside.forEach((element) => {
    element.inert = true;
    element.setAttribute('aria-hidden', 'true');
  });

  Promise.race([
    document.fonts?.ready ?? Promise.resolve(),
    new Promise((resolve) => setTimeout(resolve, 1600)),
  ]).finally(() => {
    document.documentElement.classList.add('is-ready');
    if (!opened) gate.querySelector('[data-open-invitation]')?.focus({ preventScroll: true });
  });

  const open = () => {
    if (opened) return;
    if (config.privacy.password && passwordInput?.value !== config.privacy.password) {
      passwordError.textContent = config.ui.passwordError[document.documentElement.lang] ?? config.ui.passwordError.bn;
      passwordInput?.focus();
      return;
    }
    opened = true;
    if (consent.checked) audioController.play();
    gate.classList.add('is-opening');
    document.body.classList.add('intro-complete');
    document.dispatchEvent(new CustomEvent('introopened'));

    const delay = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1150;
    setTimeout(() => {
      gate.setAttribute('aria-hidden', 'true');
      gate.querySelectorAll('button, input').forEach((control) => control.setAttribute('tabindex', '-1'));
      outside.forEach((element) => {
        element.inert = false;
        element.removeAttribute('aria-hidden');
      });
      document.body.classList.remove('is-locked');
      const title = root.querySelector('#hero-title');
      title?.setAttribute('tabindex', '-1');
      title?.focus({ preventScroll: true });
    }, delay);
  };

  gate.addEventListener('click', (event) => {
    if (event.target.closest('[data-open-invitation]')) open();
  });

  gate.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      open();
      return;
    }
    if (event.key !== 'Tab') return;
    const controls = [...gate.querySelectorAll('button:not([disabled]), input:not([disabled])')];
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  passwordInput?.addEventListener('input', () => { passwordError.textContent = ''; });
  document.addEventListener('localechange', () => {
    if (passwordError?.textContent) {
      passwordError.textContent = config.ui.passwordError[document.documentElement.lang] ?? config.ui.passwordError.bn;
    }
  });

  return { open };
}
