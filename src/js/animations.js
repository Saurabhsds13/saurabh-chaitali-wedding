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

    /* wedding: arch draws itself, gold dust drifts while the section is on screen */
    const wed = $('#wedding');
    if (wed) {
      const arch = $('.wedding__arch', wed);
      const strokes = $$('.temple-arch path, .temple-arch circle', wed);
      gsap.set(strokes, { strokeDasharray: 1, strokeDashoffset: 1 });
      const archTl = gsap.timeline({
        scrollTrigger: { trigger: arch, start: 'top 78%', once: true },
        defaults: { ease: 'power3.out' },
      });
      archTl
        .fromTo(arch, { opacity: 0 }, { opacity: 1, duration: 0.8 }, 0)
        .fromTo('.wedding__mandala', { opacity: 0, scale: 0.72, rotate: -24 }, { opacity: 0.14, scale: 1, rotate: 0, duration: 2.4, ease: 'power2.out' }, 0)
        .to(strokes, { strokeDashoffset: 0, duration: 2, stagger: 0.35, ease: 'power2.inOut' }, 0.15)
        .fromTo('.wedding__arch-content > *', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.11 }, '-=1.2');
      gsap.fromTo(
        '.wedding__pattern',
        { yPercent: -6 },
        { yPercent: 6, ease: 'none', scrollTrigger: { trigger: wed, start: 'top bottom', end: 'bottom top', scrub: true } },
      );
      const isSmallWed = window.matchMedia('(max-width: 48em)').matches;
      const motes = $$('.wedding__dust i', wed).filter((_, i) => !isSmallWed || i % 2 === 0);
      const moteTweens = motes.map((el, i) => {
        gsap.set(el, {
          left: `${gsap.utils.random(4, 96)}%`,
          top: `${gsap.utils.random(25, 100)}%`,
          scale: gsap.utils.random(0.6, 1.5),
        });
        return gsap.fromTo(
          el,
          { opacity: 0, y: 0, x: 0 },
          {
            keyframes: [
              { opacity: 0.9, duration: 1.6 },
              { opacity: 0, duration: gsap.utils.random(3, 5) },
            ],
            y: gsap.utils.random(-120, -40),
            x: gsap.utils.random(-24, 24),
            duration: gsap.utils.random(5, 8),
            ease: 'sine.inOut',
            repeat: -1,
            delay: i * 0.35,
            paused: true,
          },
        );
      });
      ScrollTrigger.create({
        trigger: wed,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => moteTweens.forEach((t) => (self.isActive ? t.play() : t.pause())),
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
const settleHero = () => $('#home')?.classList.add('hero--settled');

export function playHeroIntro() {
  const hero = $('#home');
  if (!hero) return;
  if (!root.classList.contains('anim')) return settleHero();

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.fromTo('.hero__frame', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.8, ease: 'power4.inOut', clearProps: 'clipPath' }, 0)
    .fromTo('.hero__frame img', { scale: 1.25 }, { scale: 1, duration: 2.8, ease: 'power2.out' }, 0)
    .fromTo('.hero__outline', { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 1.8 }, 0.5)
    .fromTo('.hero__ring', { opacity: 0, scale: 0.75, rotate: -30 }, { opacity: (i) => (i ? 0.15 : 0.2), scale: 1, rotate: 0, duration: 2.6, stagger: 0.2, ease: 'power2.out' }, 0.3)
    .fromTo('.hero__spark', { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 1.2, stagger: 0.3 }, 1.4)
    .fromTo('.hero__eyebrow', { opacity: 0, y: 14, letterSpacing: '0.7em' }, { opacity: 1, y: 0, letterSpacing: '0.4em', duration: 1.6 }, 0.6)
    .fromTo('.hero__flourish', { opacity: 0, scaleX: 0.5 }, { opacity: 1, scaleX: 1, duration: 1.2 }, 0.8)
    .set('.hero__names', { opacity: 1 }, 0.8)
    .fromTo('.hero__name .ch', { yPercent: 118, rotate: 4 }, { yPercent: 0, rotate: 0, duration: 1.4, stagger: 0.05, ease: 'power4.out' }, 0.9)
    .fromTo('.hero__amp', { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 1.2 }, 1.5)
    .fromTo('.hero__invite', { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 1.2 }, 1.9)
    .fromTo('.hero__date', { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 1.2 }, 2.15)
    .fromTo('.scroll-cue', { opacity: 0 }, { opacity: 1, duration: 1 }, 2.6)
    .fromTo('.site-header', { opacity: 0, y: -16 }, { opacity: 1, y: 0, duration: 1 }, 1.4)
    .add(() => {
      // letters have landed: drop their transforms, then let the gold shimmer + echo outline in
      gsap.set('.hero__name .ch', { clearProps: 'transform' });
      settleHero();
    }, 3);
}

/* ── Hero: ambient motion (gold dust, gentle mouse parallax) ─────────── */
export function initHeroAmbient() {
  const hero = $('#home');
  if (!hero || prefersReducedMotion()) return;

  const small = window.matchMedia('(max-width: 48em)').matches;
  const dust = $$('.hero__dust i', hero).filter((_, i) => !small || i % 2 === 0);
  const tweens = dust.map((el, i) => {
    gsap.set(el, { left: `${gsap.utils.random(2, 98)}%`, top: `${gsap.utils.random(20, 98)}%`, scale: gsap.utils.random(0.6, 1.6) });
    return gsap.fromTo(
      el,
      { opacity: 0, y: 0, x: 0 },
      {
        keyframes: [
          { opacity: 0.9, duration: 1.6 },
          { opacity: 0, duration: gsap.utils.random(3, 5) },
        ],
        y: gsap.utils.random(-140, -60),
        x: gsap.utils.random(-30, 30),
        duration: gsap.utils.random(5, 8),
        ease: 'sine.inOut',
        repeat: -1,
        delay: i * 0.4,
        paused: true,
      },
    );
  });
  // only run while the hero is on screen
  ScrollTrigger.create({
    trigger: hero,
    start: 'top bottom',
    end: 'bottom top',
    onToggle: (self) => tweens.forEach((t) => (self.isActive ? t.play() : t.pause())),
  });

  // desktop pointer parallax
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const frame = $('.hero__visual', hero);
    const rings = $$('.hero__ring', hero);
    const names = $('.hero__names', hero);
    const fx = gsap.quickTo(frame, 'x', { duration: 1.2, ease: 'power3.out' });
    const fy = gsap.quickTo(frame, 'y', { duration: 1.2, ease: 'power3.out' });
    const nx = gsap.quickTo(names, 'x', { duration: 1.6, ease: 'power3.out' });
    const ny = gsap.quickTo(names, 'y', { duration: 1.6, ease: 'power3.out' });
    const rx = rings.map((r, i) => gsap.quickTo(r, 'x', { duration: 1.8, ease: 'power3.out' }));
    hero.addEventListener('pointermove', (e) => {
      const px = e.clientX / window.innerWidth - 0.5;
      const py = e.clientY / window.innerHeight - 0.5;
      fx(px * -14);
      fy(py * -10);
      nx(px * 10);
      ny(py * 6);
      rx.forEach((q, i) => q(px * (i ? 26 : 38)));
    });
  }
}


