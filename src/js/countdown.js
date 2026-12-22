import gsap from 'gsap';
import { $, $$, prefersReducedMotion } from './utils.js';

/**
 * Live countdown. The target is an absolute instant (ISO string with +05:30),
 * so it is identical for every visitor regardless of their device time zone.
 */
export function initCountdown(data) {
  const ev = data.events.find((e) => e.id === data.countdown.targetEventId && e.enabled);
  const grid = $('#countdown-grid');
  if (!ev || !grid) return;

  const target = new Date(ev.startsAt).getTime();
  const els = Object.fromEntries($$('[data-cd]', grid).map((el) => [el.dataset.cd, el]));
  const sub = $('#cd-sub');
  const live = $('#cd-live');
  const last = {};
  const pad = (n) => String(n).padStart(2, '0');

  const set = (key, value, animate) => {
    const text = key === 'days' ? String(value).padStart(2, '0') : pad(value);
    if (last[key] === text) return;
    last[key] = text;
    els[key].textContent = text;
    if (animate && !prefersReducedMotion()) {
      gsap.fromTo(els[key], { y: -10, opacity: 0.25 }, { y: 0, opacity: 1, duration: 0.45, ease: 'power2.out', overwrite: true });
    }
  };

  let first = true;
  let lastMinute = -1;
  const tick = () => {
    const now = Date.now();
    const past = now >= target;
    const diff = Math.abs(target - now); // counts down to the wedding, then up from it
    const s = Math.floor(diff / 1000);
    set('days', Math.floor(s / 86400), !first);
    set('hours', Math.floor((s % 86400) / 3600), !first);
    set('minutes', Math.floor((s % 3600) / 60), !first);
    set('seconds', s % 60, !first);
    first = false;

    if (past) {
      const within12h = now - target < 12 * 3600 * 1000;
      const msg = within12h ? data.countdown.afterTitle : data.countdown.marriedSub || data.countdown.afterLater;
      if (sub.textContent !== msg) sub.textContent = msg;
      grid.classList.add('is-done');
    }
    const minute = Math.floor(s / 60);
    if (minute !== lastMinute) {
      lastMinute = minute;
      live.textContent = diff
        ? past
          ? `${Math.floor(s / 86400)} days married.`
          : `${Math.floor(s / 86400)} days, ${Math.floor((s % 86400) / 3600)} hours and ${Math.floor((s % 3600) / 60)} minutes to go.`
        : sub.textContent;
    }
  };

  // Align to the system clock so seconds never drift.
  const loop = () => {
    tick();
    // after the wedding, tick once a minute only to update the thank-you message
    const delay = target - Date.now() > 0 ? 1000 - (Date.now() % 1000) + 5 : 60000;
    setTimeout(loop, delay);
  };
  loop();
  document.addEventListener('visibilitychange', () => !document.hidden && tick());
}
