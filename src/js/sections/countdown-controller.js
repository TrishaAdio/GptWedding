import { localText, localNumber } from '../utils/text.js';

export function initCountdown(config, root, frameLoop, getLocale) {
  const target = new Date(config.wedding.dateTime).getTime();
  const ceremonyEnd = target + config.wedding.ceremonyWindowMinutes * 60_000;
  const containers = Object.fromEntries(
    [...root.querySelectorAll('[data-countdown-unit]')].map((element) => [element.dataset.countdownUnit, element]),
  );
  const state = root.querySelector('[data-countdown-state]');
  const pillDays = root.querySelector('[data-pill-days]');
  const liveRegion = document.querySelector('#live-region');
  let lastSecond = null;
  let lastAnnouncementMinute = null;
  let snapshot = null;

  function update() {
    const now = Date.now();
    const remaining = Math.max(0, target - now);
    const totalSeconds = Math.floor(remaining / 1000);
    if (totalSeconds === lastSecond) return;
    lastSecond = totalSeconds;

    snapshot = {
      days: Math.floor(totalSeconds / 86400),
      hours: Math.floor((totalSeconds % 86400) / 3600),
      minutes: Math.floor((totalSeconds % 3600) / 60),
      seconds: totalSeconds % 60,
    };
    renderSnapshot();

    const locale = getLocale();
    if (now >= target && now < ceremonyEnd) {
      state.textContent = localText(config.ui.ceremonyLive, locale);
    } else if (now >= ceremonyEnd) {
      state.textContent = localText(config.ui.ceremonyComplete, locale);
    } else {
      state.textContent = '';
    }

    const minute = Math.floor(totalSeconds / 60);
    if (minute !== lastAnnouncementMinute && (snapshot.seconds === 0 || lastAnnouncementMinute == null)) {
      lastAnnouncementMinute = minute;
      if (liveRegion && remaining > 0) {
        const labels = config.ui.countdownLabels;
        liveRegion.textContent = `${localNumber(snapshot.days, locale)} ${localText(labels.days, locale)}, ${localNumber(snapshot.hours, locale)} ${localText(labels.hours, locale)}, ${localNumber(snapshot.minutes, locale)} ${localText(labels.minutes, locale)}`;
      }
    }

    updateUpcomingEvent(config, root, now);
  }

  function renderSnapshot() {
    if (!snapshot) return;
    const locale = getLocale();
    Object.entries(snapshot).forEach(([unit, value]) => {
      const width = unit === 'days' ? Math.max(2, String(value).length) : 2;
      const display = localNumber(String(value).padStart(width, '0'), locale);
      renderDigits(containers[unit], display);
    });
    pillDays.textContent = localNumber(snapshot.days, locale);
  }

  document.addEventListener('localechange', renderSnapshot);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      lastSecond = null;
      update();
    }
  });
  update();
  const unsubscribe = frameLoop.add(update);
  return { destroy: unsubscribe };
}

function renderDigits(container, value) {
  const current = [...container.querySelectorAll('.digit-window')];
  while (current.length < value.length) {
    const windowElement = document.createElement('span');
    windowElement.className = 'digit-window';
    const track = document.createElement('span');
    track.className = 'digit-track';
    const digit = document.createElement('span');
    digit.textContent = '0';
    track.append(digit);
    windowElement.append(track);
    container.append(windowElement);
    current.push(windowElement);
  }
  while (current.length > value.length) current.pop().remove();

  [...value].forEach((digit, index) => {
    const track = current[index].querySelector('.digit-track');
    if (track.dataset.value === digit) return;
    track.dataset.value = digit;
    track.textContent = '';
    const span = document.createElement('span');
    span.textContent = digit;
    track.append(span);
    track.getAnimations().forEach((animation) => animation.cancel());
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      track.animate(
        [
          { transform: 'translate3d(0,-45%,0)', opacity: .2 },
          { transform: 'translate3d(0,0,0)', opacity: 1 },
        ],
        { duration: 520, easing: 'cubic-bezier(.22,1,.36,1)' },
      );
    }
  });
}

function updateUpcomingEvent(config, root, now) {
  const upcoming = config.events.find((event) => new Date(event.start).getTime() > now)?.id;
  root.querySelectorAll('[data-event-id]').forEach((card) => {
    const isNext = card.dataset.eventId === upcoming;
    card.classList.toggle('is-next', isNext);
    const badge = card.querySelector('[data-next-badge]');
    if (badge) badge.hidden = !isNext;
  });
}
