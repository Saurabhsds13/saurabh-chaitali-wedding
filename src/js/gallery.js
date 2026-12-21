import gsap from 'gsap';
import { $, $$, lockScroll, unlockScroll, prefersReducedMotion } from './utils.js';
import { icons } from './art.js';

const SLIDE_MS = 4500;

export function initGallery(cfg) {
  const items = cfg.items;
  const box = $('#lightbox');
  if (!box || !items.length) return;

  const stage = $('#lb-stage');
  const count = $('#lb-count');
  const caption = $('#lb-caption');
  const playBtn = $('#lb-play');
  const slideshowBtn = $('#slideshow-btn');
  let order = []; // indexes of items that actually have a file
  let pos = 0;
  let timer = null;
  let opener = null;
  let busy = false;

  const usable = () =>
    $$('.gallery__btn')
      .filter((b) => !b.closest('.gallery__item').classList.contains('is-missing'))
      .map((b) => Number(b.dataset.index));

  /* ── render a slide ── */
  const build = (item) => {
    const wrap = document.createElement('figure');
    wrap.className = 'lightbox__slide';
    if (item.type === 'video') {
      const v = document.createElement('video');
      v.src = item.src;
      v.poster = item.poster || '';
      v.controls = true;
      v.playsInline = true;
      v.preload = 'metadata';
      v.setAttribute('aria-label', item.alt);
      wrap.append(v);
    } else {
      const im = new Image();
      im.src = item.src;
      im.alt = item.alt;
      im.decoding = 'async';
      im.addEventListener('error', () => {
        wrap.classList.add('is-missing');
      });
      wrap.append(im);
    }
    return wrap;
  };

  const show = (newPos, dir = 1, instant = false) => {
    if (!order.length) return;
    pos = (newPos + order.length) % order.length;
    const item = items[order[pos]];
    const next = build(item);
    const old = stage.firstElementChild;
    const dist = prefersReducedMotion() ? 0 : 40 * dir;

    count.textContent = `${pos + 1} / ${order.length}`;
    caption.textContent = item.caption || '';
    caption.hidden = !item.caption;

    stage.append(next);
    if (instant || prefersReducedMotion() || !old) {
      old?.remove();
      gsap.set(next, { opacity: 1 });
    } else {
      busy = true;
      gsap.fromTo(next, { opacity: 0, x: dist }, { opacity: 1, x: 0, duration: 0.6, ease: 'power3.out' });
      gsap.to(old, {
        opacity: 0,
        x: -dist,
        duration: 0.45,
        ease: 'power2.in',
        onComplete: () => {
          old.remove();
          busy = false;
        },
      });
    }
    // warm the next image
    const peek = items[order[(pos + 1) % order.length]];
    if (peek && peek.type !== 'video') new Image().src = peek.src;
  };

  const step = (dir) => {
    if (busy) return;
    show(pos + dir, dir);
  };

  /* ── slideshow ── */
  const setPlaying = (on) => {
    clearInterval(timer);
    timer = null;
    if (on) timer = setInterval(() => step(1), SLIDE_MS);
    const label = on ? 'Pause slideshow' : 'Play slideshow';
    playBtn.innerHTML = on ? icons.pause : icons.play;
    playBtn.setAttribute('aria-label', label);
    slideshowBtn.innerHTML = `${on ? icons.pause : icons.play}<span>${label}</span>`;
  };

  /* ── open / close ── */
  const open = (itemIndex, autoplay = false) => {
    order = usable();
    if (!order.length) return;
    const start = Math.max(0, order.indexOf(itemIndex));
    opener = document.activeElement;
    box.hidden = false;
    lockScroll();
    stage.innerHTML = '';
    show(start, 1, true);
    gsap.fromTo(box, { opacity: 0 }, { opacity: 1, duration: prefersReducedMotion() ? 0 : 0.4 });
    $('#lb-close').focus();
    setPlaying(autoplay);
  };

  const close = () => {
    setPlaying(false);
    box.hidden = true;
    stage.innerHTML = '';
    unlockScroll();
    opener?.focus?.();
  };

  /* ── events ── */
  $('#gallery').addEventListener('click', (e) => {
    const btn = e.target.closest('.gallery__btn');
    if (btn) open(Number(btn.dataset.index));
  });
  slideshowBtn.addEventListener('click', () => open(usable()[0] ?? 0, true));
  $('#lb-close').addEventListener('click', close);
  $('#lb-prev').addEventListener('click', () => {
    setPlaying(false);
    step(-1);
  });
  $('#lb-next').addEventListener('click', () => {
    setPlaying(false);
    step(1);
  });
  playBtn.addEventListener('click', () => setPlaying(!timer));
  box.addEventListener('click', (e) => {
    if (e.target === box || e.target === stage) close();
  });

  document.addEventListener('keydown', (e) => {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight') {
      setPlaying(false);
      step(1);
    } else if (e.key === 'ArrowLeft') {
      setPlaying(false);
      step(-1);
    } else if (e.key === 'Tab') {
      // keep focus inside the dialog
      const f = $$('button:not([hidden]), video', box);
      const first = f[0];
      const lastEl = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        lastEl.focus();
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // swipe
  let startX = 0;
  let startY = 0;
  stage.addEventListener('pointerdown', (e) => {
    startX = e.clientX;
    startY = e.clientY;
  });
  stage.addEventListener('pointerup', (e) => {
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - startY)) {
      setPlaying(false);
      step(dx < 0 ? 1 : -1);
    }
  });
}
