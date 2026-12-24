import gsap from 'gsap';
import { prefersReducedMotion } from './utils.js';

/**
 * A short shower of marigold and gold petals when the visitor enters the invitation
 * (a nod to the flowers showered at the varmala). It runs once, lasts about six
 * seconds, uses only transforms, and removes itself from the page when it ends.
 * Skipped entirely for visitors who prefer reduced motion.
 */
const COLOURS = [
  'var(--turmeric)',
  'var(--gold)',
  'var(--ivory)',
  'color-mix(in srgb, var(--turmeric) 60%, var(--burgundy))',
];

export function petalShower() {
  if (prefersReducedMotion()) return;

  const small = window.matchMedia('(max-width: 48em)').matches;
  const count = small ? 18 : 30;
  const w = window.innerWidth;
  const h = window.innerHeight;

  const wrap = document.createElement('div');
  wrap.className = 'petal-shower';
  wrap.setAttribute('aria-hidden', 'true');
  document.body.appendChild(wrap);

  const tl = gsap.timeline({ onComplete: () => wrap.remove() });

  for (let i = 0; i < count; i++) {
    const petal = document.createElement('i');
    const size = gsap.utils.random(0.55, 1.05);
    petal.style.width = `${size}rem`;
    petal.style.height = `${size * 1.4}rem`;
    petal.style.background = COLOURS[i % COLOURS.length];
    wrap.appendChild(petal);

    const start = gsap.utils.random(0, 1.8);
    const fall = gsap.utils.random(3.2, 5);
    const x0 = gsap.utils.random(-0.05, 1.05) * w;
    const r0 = gsap.utils.random(0, 360);

    gsap.set(petal, { x: x0, y: -40, rotation: r0, opacity: 0 });
    tl.to(petal, { y: h + 60, duration: fall, ease: 'none' }, start)
      .to(petal, { x: x0 + gsap.utils.random(-130, 130), duration: fall, ease: 'sine.inOut' }, start)
      .to(petal, { rotation: r0 + gsap.utils.random(200, 520), duration: fall, ease: 'none' }, start)
      .to(petal, { opacity: 0.9, duration: 0.6 }, start)
      .to(petal, { opacity: 0, duration: 0.9 }, start + fall - 0.9);
  }
}
