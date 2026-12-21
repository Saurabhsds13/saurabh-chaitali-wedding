import gsap from 'gsap';
import { $, toast } from './utils.js';

/**
 * Optional background music with two tracks ('entry' and 'main').
 * - Never autoplays: playback starts only from a click/tap handler.
 * - Audio elements are created lazily, so nothing downloads until requested.
 * - Switching tracks crossfades.
 *
 * `available` says which tracks actually exist, e.g. { entry: true, main: true }.
 */
export function initAudio(cfg, available) {
  const btn = $('#music-btn');
  const names = ['entry', 'main'].filter((n) => cfg[n]?.src && available[n]);
  const tracks = Object.fromEntries(names.map((n) => [n, { el: null, fade: { v: 0 } }]));
  const listeners = new Set();
  let current = null;
  let playing = false;
  let resumeAfterHide = false;

  const notify = () => {
    btn.classList.toggle('is-playing', playing);
    btn.setAttribute('aria-pressed', String(playing));
    btn.setAttribute('aria-label', `${playing ? 'Pause' : 'Play'} ${cfg.label}`);
    listeners.forEach((fn) => fn({ playing, current }));
  };

  const ensure = (name) => {
    const t = tracks[name];
    if (t.el) return t.el;
    t.el = new Audio();
    t.el.src = cfg[name].src;
    t.el.loop = true;
    t.el.preload = 'auto';
    t.el.volume = 0;
    t.el.addEventListener('error', () => {
      if (current === name) {
        playing = false;
        notify();
      }
      toast('Music could not be loaded');
    });
    return t.el;
  };

  const fadeTo = (name, value, duration, done) => {
    const t = tracks[name];
    if (!t?.el) return done?.();
    gsap.killTweensOf(t.fade);
    t.fade.v = t.el.volume;
    gsap.to(t.fade, {
      v: value,
      duration,
      ease: 'power1.inOut',
      onUpdate: () => (t.el.volume = Math.min(1, Math.max(0, t.fade.v))),
      onComplete: done,
    });
  };

  /** Start a track (crossfading from whatever is playing). Call from a user gesture. */
  const play = async (name) => {
    if (!tracks[name]) return false;
    if (playing && current === name) return true;
    const previous = playing ? current : null;
    try {
      const el = ensure(name);
      await el.play();
    } catch {
      toast('Tap the music button to start the music');
      return false;
    }
    if (previous && previous !== name) {
      fadeTo(previous, 0, 1.4, () => tracks[previous].el.pause());
    }
    current = name;
    playing = true;
    fadeTo(name, cfg.volume, 1.8);
    notify();
    return true;
  };

  const pause = () => {
    if (!playing || !current) return;
    const name = current;
    playing = false;
    notify();
    fadeTo(name, 0, 0.9, () => tracks[name].el.pause());
  };

  /** Move to the main track if music is playing (used when entering the invitation). */
  const switchTo = (name) => (tracks[name] ? play(name) : Promise.resolve(false));

  btn.addEventListener('click', () => {
    if (playing) pause();
    else play(tracks.main ? 'main' : current || names[0]);
  });

  document.addEventListener('visibilitychange', () => {
    const el = current && tracks[current]?.el;
    if (!el) return;
    if (document.hidden && playing) {
      resumeAfterHide = true;
      el.pause();
    } else if (!document.hidden && resumeAfterHide) {
      resumeAfterHide = false;
      el.play().catch(() => {});
    }
  });

  return {
    play,
    pause,
    switchTo,
    has: (name) => Boolean(tracks[name]),
    hasAny: () => names.length > 0,
    isPlaying: () => playing,
    onChange: (fn) => listeners.add(fn),
  };
}
