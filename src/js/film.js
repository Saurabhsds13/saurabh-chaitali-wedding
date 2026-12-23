import { $ } from './utils.js';

/**
 * Pre-wedding film (YouTube), "lite" embed.
 * Only a poster image loads with the page. The real player (privacy-friendly
 * youtube-nocookie.com) is created when the visitor taps play, so the page
 * stays fast and nothing is requested from YouTube's player until then.
 */
export function initFilm({ onPlay } = {}) {
  const btn = $('.film__play');
  if (!btn) return;

  /* poster: use the HD thumbnail, fall back to the standard one if YouTube has none */
  const img = $('.film__poster', btn);
  const fallback = img.dataset.fallback;
  let usedFallback = false;
  const useFallback = () => {
    if (usedFallback || !fallback) {
      img.hidden = true; // frame keeps its burgundy background
      return;
    }
    usedFallback = true;
    img.src = fallback;
  };
  img.addEventListener('error', useFallback);
  img.addEventListener('load', () => {
    if (img.naturalWidth && img.naturalWidth <= 120) useFallback(); // YouTube's "no HD" placeholder
  });

  btn.addEventListener('click', () => {
    onPlay?.();
    const frame = document.createElement('iframe');
    const id = encodeURIComponent(btn.dataset.yt);
    frame.className = 'film__iframe';
    frame.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
    frame.title = btn.dataset.title || 'Pre-wedding film';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    btn.replaceWith(frame);
    frame.focus();
  });
}
