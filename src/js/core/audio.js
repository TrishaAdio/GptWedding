import { icon } from '../utils/icons.js';
import { localText } from '../utils/text.js';

export function initAudio(config, root, getLocale) {
  const audio = root.querySelector('[data-wedding-audio]');
  const button = root.querySelector('[data-music-toggle]');
  const liveRegion = document.querySelector('#live-region');
  let playing = false;

  const update = () => {
    const label = playing ? config.ui.musicOn : config.ui.musicOff;
    button.dataset.ariaBn = label.bn;
    button.dataset.ariaEn = label.en;
    button.setAttribute('aria-label', localText(label, getLocale()));
    button.classList.toggle('is-playing', playing);
    button.querySelector('[data-music-icon]').innerHTML = icon(playing ? 'mute' : 'music');
  };

  const play = async () => {
    if (!config.music.enabled || config.music.isPlaceholder) {
      liveRegion.textContent = localText(config.ui.audioUnavailable, getLocale());
      return false;
    }
    try {
      audio.muted = false;
      audio.volume = 0.55;
      await audio.play();
      playing = true;
      update();
      return true;
    } catch {
      liveRegion.textContent = localText(config.ui.audioUnavailable, getLocale());
      return false;
    }
  };

  const pause = () => {
    audio.pause();
    playing = false;
    update();
  };

  button.addEventListener('click', () => playing ? pause() : play());
  audio.addEventListener('ended', pause);
  audio.addEventListener('pause', () => {
    if (!audio.ended && playing) {
      playing = false;
      update();
    }
  });
  document.addEventListener('localechange', update);
  update();

  return { play, pause, get playing() { return playing; } };
}
