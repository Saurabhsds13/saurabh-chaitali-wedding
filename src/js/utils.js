export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Escape text before placing it in an HTML string. */
export const esc = (value = '') =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

/* ── Date helpers (always rendered in the wedding's own time zone) ─────── */
let TZ = 'Asia/Kolkata';
export const setTimeZone = (tz) => (TZ = tz);

const fmt = (iso, locale, opts) =>
  new Intl.DateTimeFormat(locale, { timeZone: TZ, ...opts }).format(new Date(iso));

export const dateParts = (iso) => ({
  day: fmt(iso, 'en-GB', { day: 'numeric' }),
  month: fmt(iso, 'en-GB', { month: 'long' }),
  year: fmt(iso, 'en-GB', { year: 'numeric' }),
  weekday: fmt(iso, 'en-GB', { weekday: 'long' }),
});
export const formatDate = (iso) =>
  fmt(iso, 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
export const formatTime = (iso) =>
  fmt(iso, 'en-US', { hour: 'numeric', minute: '2-digit', hour12: true });

/* ── Scroll locking (reference counted so overlays can stack) ─────────── */
let locks = 0;
export const lockScroll = () => {
  locks += 1;
  document.documentElement.classList.add('is-locked');
};
export const unlockScroll = () => {
  locks = Math.max(0, locks - 1);
  if (locks === 0) document.documentElement.classList.remove('is-locked');
};
/** The welcome screen is locked by an inline script in <head>; adopt it. */
export const adoptInitialLock = () => {
  locks = 1;
};

/* ── Toast ────────────────────────────────────────────────────────────── */
let toastTimer;
export const toast = (message) => {
  const el = $('#toast');
  if (!el) return;
  el.textContent = message;
  el.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-visible'), 3200);
};
