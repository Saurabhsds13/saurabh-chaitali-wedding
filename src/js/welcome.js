import gsap from 'gsap';
import { $, unlockScroll, prefersReducedMotion } from './utils.js';

/**
 * Welcome screen: gentle intro (Ganesha drawn line by line, gold dust drifting)
 * and a "doors open" transition into the invitation.
 *
 * Callbacks:
 *  onEnter(withMusic)  fires inside the click handler (a valid user gesture)
 *  onOpening()         fires as the doors begin to open (start hero animation)
 *  onDone()            fires when the overlay is gone
 */
export function initWelcome({ audioAvailable, onEnter, onOpening, onDone }) {
  const el = $('#welcome');
  if (!el) {
    unlockScroll();
    onOpening();
    onDone();
    return;
  }

  const reduce = prefersReducedMotion();
  const enterBtn = $('#enter-btn');
  const musicBtn = $('#enter-music-btn');
  const particles = $('.welcome__particles', el);
  const dust = [];
  let entered = false;

  if (audioAvailable) musicBtn.hidden = false;

  if (!reduce) {
    /* gold dust: 14 tiny particles drifting upward and fading */
    for (let i = 0; i < 14; i++) {
      const s = document.createElement('i');
      const size = gsap.utils.random(2, 4.5);
      Object.assign(s.style, {
        left: `${gsap.utils.random(2, 98)}%`,
        top: `${gsap.utils.random(10, 95)}%`,
        width: `${size}px`,
        height: `${size}px`,
      });
      particles.append(s);
      dust.push(
        gsap.fromTo(
          s,
          { opacity: 0.9, y: 0, x: 0 },
          {
            opacity: 0,
            y: gsap.utils.random(-120, -50),
            x: gsap.utils.random(-24, 24),
            duration: gsap.utils.random(5, 9),
            repeat: -1,
            delay: gsap.utils.random(0, 5),
            ease: 'sine.inOut',
          },
        ),
      );
    }

    /* intro choreography */
    gsap
      .timeline({ defaults: { ease: 'power3.out' } })
      .from('.g-draw', { strokeDashoffset: 1, duration: 2.2, stagger: 0.07, ease: 'power2.inOut' }, 0.2)
      .from('.g-halo', { opacity: 0, duration: 1.6 }, 0.2)
      .from('.welcome__floral', { opacity: 0, duration: 1.8, stagger: 0.12 }, 0)
      .from('.welcome__shloka', { opacity: 0, y: 14, duration: 1.2 }, 0.3)
      .from('.welcome__eyebrow', { opacity: 0, y: 14, duration: 1 }, 1.2)
      .from('.welcome__names', { opacity: 0, y: 20, duration: 1.3 }, 1.4)
      .from('.welcome__tagline, .welcome__date', { opacity: 0, y: 14, duration: 1.1, stagger: 0.15 }, 1.8)
      .from('.welcome__actions', { opacity: 0, y: 14, duration: 1 }, 2.2);
  }

  const finish = () => {
    dust.forEach((t) => t.kill());
    el.remove();
    unlockScroll();
    window.scrollTo(0, 0);
    onDone();
  };

  const enter = (withMusic) => {
    if (entered) return;
    entered = true;
    enterBtn.disabled = true;
    musicBtn.disabled = true;
    onEnter(withMusic);

    if (reduce) {
      onOpening();
      gsap.to(el, { opacity: 0, duration: 0.4, onComplete: finish });
      return;
    }
    gsap
      .timeline({ onComplete: finish })
      .to('.welcome__content, .welcome__floral, .welcome__particles, .welcome__glow', { opacity: 0, y: -16, duration: 0.7, ease: 'power2.in' })
      .to('.welcome__panel--l', { xPercent: -101, duration: 1.5, ease: 'power4.inOut' }, 0.45)
      .to('.welcome__panel--r', { xPercent: 101, duration: 1.5, ease: 'power4.inOut' }, 0.45)
      .add(onOpening, 0.95);
  };

  enterBtn.addEventListener('click', () => enter(false));
  musicBtn.addEventListener('click', () => enter(true));
  enterBtn.focus({ preventScroll: true });
}
