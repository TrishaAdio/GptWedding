export function initPetals(canvas, frameLoop) {
  if (!canvas) return { destroy() {} };
  const context = canvas.getContext('2d', { alpha: true });
  const coarse = matchMedia('(pointer: coarse)').matches;
  const count = coarse ? 36 : 72;
  let width = 0;
  let height = 0;
  let running = true;
  let particles = [];

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    particles = Array.from({ length: count }, () => makeParticle(width, height));
  };

  let last = 0;
  const unsubscribe = frameLoop.add((time) => {
    if (!running || !width || time - last < 16) return;
    const delta = Math.min(2, (time - last) / 16.67 || 1);
    last = time;
    context.clearRect(0, 0, width, height);
    particles.forEach((particle) => {
      particle.y += particle.speed * delta;
      particle.x += Math.sin((particle.y + particle.phase) * .012) * .18 * delta;
      particle.rotation += particle.spin * delta;
      if (particle.y > height + 20) Object.assign(particle, makeParticle(width, height, true));
      context.save();
      context.translate(particle.x, particle.y);
      context.rotate(particle.rotation);
      context.globalAlpha = particle.alpha;
      context.fillStyle = particle.color;
      context.beginPath();
      context.ellipse(0, 0, particle.size * .45, particle.size, .4, 0, Math.PI * 2);
      context.fill();
      context.restore();
    });
  });

  const observer = new IntersectionObserver(([entry]) => running = entry.isIntersecting, { rootMargin: '10%' });
  observer.observe(canvas);
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  resize();

  return {
    destroy() {
      unsubscribe();
      observer.disconnect();
      resizeObserver.disconnect();
      context.clearRect(0, 0, width, height);
      canvas.remove();
    },
  };
}

function makeParticle(width, height, above = false) {
  return {
    x: Math.random() * width,
    y: above ? -20 - Math.random() * height * .2 : Math.random() * height,
    size: 3 + Math.random() * 5,
    speed: .18 + Math.random() * .45,
    spin: (Math.random() - .5) * .018,
    rotation: Math.random() * Math.PI,
    phase: Math.random() * 300,
    alpha: .28 + Math.random() * .5,
    color: Math.random() > .35 ? '#F2B632' : '#B3122C',
  };
}
