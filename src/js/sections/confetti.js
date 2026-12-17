import '../../styles/confetti.css';

export function burstPetals(tier = 'medium') {
  if (tier === 'low' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const count = tier === 'high' ? 28 : 14;
  const container = document.createElement('div');
  container.className = 'petal-confetti';
  for (let index = 0; index < count; index += 1) {
    const petal = document.createElement('i');
    petal.className = 'confetti-petal';
    const angle = (Math.PI * 2 * index) / count + Math.random() * .35;
    const distance = 100 + Math.random() * 240;
    petal.style.setProperty('--x', `${Math.cos(angle) * distance}px`);
    petal.style.setProperty('--y', `${Math.sin(angle) * distance + 80}px`);
    petal.style.setProperty('--r', `${Math.round(Math.random() * 720 - 360)}deg`);
    petal.style.animationDelay = `${Math.random() * 120}ms`;
    container.append(petal);
  }
  document.body.append(container);
  setTimeout(() => container.remove(), 1500);
}
