const order = ['low', 'medium', 'high'];

export function createQualityController(frameLoop) {
  let tier = detectInitialTier();
  let probeStart = 0;
  let lastFrame = 0;
  let probeFrames = 0;
  let slowSince = 0;
  let recent = [];
  let probeComplete = false;

  applyTier(tier, 'capabilities');

  navigator.getBattery?.().then((battery) => {
    if (battery.savingMode === true) downgrade('battery-saver');
  }).catch(() => {});

  const unsubscribe = frameLoop.add((time) => {
    if (document.hidden) {
      lastFrame = time;
      recent = [];
      slowSince = 0;
      return;
    }
    if (!probeStart) probeStart = time;
    if (lastFrame) {
      const delta = time - lastFrame;
      if (delta > 0 && delta < 250) {
        probeFrames += 1;
        recent.push({ time, delta });
      }
    }
    lastFrame = time;

    if (!probeComplete && time - probeStart >= 1000) {
      probeComplete = true;
      const fps = probeFrames / ((time - probeStart) / 1000);
      if (fps < 45) downgrade('startup-fps');
      document.dispatchEvent(new CustomEvent('qualityready', { detail: { tier, fps: Math.round(fps) } }));
    }

    recent = recent.filter((sample) => time - sample.time <= 2000);
    if (recent.length > 10) {
      const averageDelta = recent.reduce((sum, sample) => sum + sample.delta, 0) / recent.length;
      const fps = 1000 / averageDelta;
      if (fps < 45) {
        if (!slowSince) slowSince = time;
        if (time - slowSince >= 2000) {
          downgrade('runtime-fps');
          slowSince = 0;
          recent = [];
        }
      } else {
        slowSince = 0;
      }
    }
  });

  function downgrade(reason) {
    const index = order.indexOf(tier);
    if (index <= 0) return;
    tier = order[index - 1];
    applyTier(tier, reason);
  }

  function applyTier(nextTier, reason) {
    document.documentElement.dataset.tier = nextTier;
    document.dispatchEvent(new CustomEvent('qualitychange', { detail: { tier: nextTier, reason } }));
  }

  return {
    get tier() { return tier; },
    downgrade,
    destroy: unsubscribe,
  };
}

function detectInitialTier() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const cores = Number(navigator.hardwareConcurrency || 4);
  const clientHintMobile = navigator.userAgentData?.mobile;
  const mobile = typeof clientHintMobile === 'boolean' ? clientHintMobile : /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
  const memorySignal = Number(navigator.deviceMemory || 0);
  const memory = memorySignal || (!mobile && cores >= 8 ? 8 : 4);
  const slowNetwork = ['slow-2g', '2g', '3g'].includes(connection?.effectiveType);
  const coarse = matchMedia('(pointer: coarse)').matches;
  const shortestSide = Math.min(screen.width, screen.height);
  const compactScreen = shortestSide <= 420;
  const highDprSmallScreen = devicePixelRatio > 2 && compactScreen;

  if (reduced || connection?.saveData || memory <= 2 || (cores <= 4 && slowNetwork)) return 'low';
  if (memory >= 6 && cores >= 6 && !slowNetwork && (!coarse || (memory >= 8 && cores >= 8) || !highDprSmallScreen)) return 'high';
  return 'medium';
}
