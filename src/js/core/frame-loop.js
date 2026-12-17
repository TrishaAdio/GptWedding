export function createFrameLoop() {
  const subscribers = new Set();
  let rafId = 0;
  let externalTicker = null;

  const notify = (time) => {
    subscribers.forEach((callback) => callback(time));
  };

  const nativeTick = (time) => {
    notify(time);
    rafId = requestAnimationFrame(nativeTick);
  };

  rafId = requestAnimationFrame(nativeTick);

  return {
    add(callback) {
      subscribers.add(callback);
      return () => subscribers.delete(callback);
    },
    adoptGsapTicker(ticker) {
      if (externalTicker) return;
      cancelAnimationFrame(rafId);
      externalTicker = ticker;
      externalTicker.add((seconds) => notify(seconds * 1000));
    },
    stop() {
      cancelAnimationFrame(rafId);
      subscribers.clear();
    },
  };
}
