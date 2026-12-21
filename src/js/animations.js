import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { $, $$, prefersReducedMotion } from './utils.js';

gsap.registerPlugin(ScrollTrigger);

const root = document.documentElement;

/**
 * Scroll-driven animation. Content is visible by default; the `anim` class
 * (which hides elements before they reveal) is added only when GSAP is
 * running and the visitor has not asked for reduced motion.
 */
export function initAnimations() {
  if (prefersReducedMotion()) return false;
  try {
    root.classList.add('anim');

    /* generic reveals */
    $$('[data-reveal]').forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        },
      );
    });

    /* subtle image parallax */
    $$('[data-parallax-wrap]').forEach((wrap) => {
      const img = $('[data-parallax]', wrap) || $('img', wrap);
      if (!img) return;
      gsap.fromTo(
        img,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: { trigger: wrap, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
    });

    /* timeline: line draws as you scroll, dots light up */
    const list = $('#timeline-list');
    if (list) {
      gsap.fromTo(
        '.timeline__progress',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top',
          scrollTrigger: { trigger: list, start: 'top 60%', end: 'bottom 70%', scrub: true },
        },
      );
      $$('.tl-item', list).forEach((item) =>
        ScrollTrigger.create({
          trigger: item,
          start: 'top 65%',
          onEnter: () => item.classList.add('is-lit'),
          onLeaveBack: () => item.classList.remove('is-lit'),
        }),
      );
    }

    /* haldi petals fall only while the section is on screen */
    const haldi = $('#haldi');
    if (haldi) {
      const isSmall = window.matchMedia('(max-width: 48em)').matches;
      const petals = $$('.petal', haldi).filter((_, i) => !isSmall || i % 2 === 0);
      const tweens = petals.map((p, i) => {
        const startX = gsap.utils.random(0, 100);
        gsap.set(p, { left: `${startX}%`, top: '-6%', opacity: 0 });
        return gsap
          .timeline({ paused: true, repeat: -1, delay: i * 1.1 })
          .to(p, { opacity: 0.85, duration: 1.2 }, 0)
          .to(p, { top: '104%', duration: gsap.utils.random(14, 22), ease: 'none' }, 0)
          .to(p, { x: gsap.utils.random(-70, 70), rotation: gsap.utils.random(-200, 200), duration: gsap.utils.random(14, 22), ease: 'sine.inOut' }, 0)
          .to(p, { opacity: 0, duration: 1.5 }, '-=1.5');
      });
      ScrollTrigger.create({
        trigger: haldi,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => tweens.forEach((t) => (self.isActive ? t.play() : t.pause())),
      });
      gsap.to('.haldi__sun', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: { trigger: haldi, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    }

    /* final section: staged reveal, then the scene gently fades out */
    const finalEl = $('#final');
    if (finalEl) {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: finalEl, start: 'top 55%', once: true },
        defaults: { ease: 'power3.out' },
      });
      tl.fromTo('.final__lotus', { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 1.4 })
        .fromTo('[data-final]', { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 1.2, stagger: 0.28 }, '-=0.9')
        .fromTo('.final__sparkles i', { opacity: 0 }, { opacity: 1, duration: 1.4, stagger: 0.12 }, '-=1.4');
      gsap.fromTo(
        '.final__veil',
        { opacity: 0.35 },
        { opacity: 0.88, ease: 'none', scrollTrigger: { trigger: finalEl, start: 'center center', end: 'bottom bottom', scrub: true } },
      );
      $$('.final__sparkles i', finalEl).forEach((s, i) => {
        gsap.set(s, { left: `${8 + ((i * 83) % 84)}%`, top: `${10 + ((i * 47) % 78)}%` });
        gsap.to(s, { opacity: 0.15, scale: 0.6, duration: gsap.utils.random(2.5, 4.5), repeat: -1, yoyo: true, ease: 'sine.inOut', delay: i * 0.3 });
      });
    }

    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    window.addEventListener('load', () => ScrollTrigger.refresh());
    return true;
  } catch (err) {
    console.warn('Animations disabled:', err);
    root.classList.remove('anim');
    return false;
  }
}

/* ── Hero: cinematic reveal ──────────────────────────────────────────── */
export function playHeroIntro() {
  const hero = $('#home');
  if (!hero || !root.classList.contains('anim')) return;
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.fromTo('.hero__media img', { scale: 1.2 }, { scale: 1, duration: 2.8, ease: 'power2.out' }, 0)
    .fromTo('.hero__shade', { opacity: 0 }, { opacity: 1, duration: 1.6 }, 0)
    .set('.hero__names', { opacity: 1 }, 0)
    .fromTo('.hero__name .ch', { yPercent: 115 }, { yPercent: 0, duration: 1.3, stagger: 0.055, ease: 'power4.out' }, 0.35)
    .fromTo('.hero__amp', { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 1.1 }, 0.9)
    .fromTo('.hero__invite', { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 1.2 }, 1.25)
    .fromTo('.hero__date', { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 1.2 }, 1.5)
    .fromTo('.scroll-cue', { opacity: 0 }, { opacity: 1, duration: 1 }, 2)
    .fromTo('.site-header', { opacity: 0, y: -16 }, { opacity: 1, y: 0, duration: 1 }, 1.4);
}
