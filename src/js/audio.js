import gsap from 'gsap';
import { $, toast } from './utils.js';

/**
 * Optional background music.
 * - Never autoplays: playback starts only from a click/tap handler.
 * - The <audio> element is created lazily, so no bytes are downloaded
 *   until the visitor asks for music.
 */
export function initAudio(cfg) {
  const btn = $('#music-btn');
  let audio = null;
  let playing = false;
  let fileMissing = false;
  let resumeAfterHide = false;
  const fade = { v: 0 };

  const ensure = () => {
    if (audio) return audio;
    audio = new Audio();
    audio.src = cfg.src;
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0;
    audio.addEventListener('error', () => {
      fileMissing = true;
      playing = false;
      render();
      toast('Music file not found. Add assets/audio/wedding-music.mp3');
    });
    return audio;
  };

  const render = () => {
    btn.classList.toggle('is-playing', playing);
    btn.setAttribute('aria-pressed', String(playing));
    btn.setAttribute('aria-label', `${playing ? 'Pause' : 'Play'} ${cfg.label}`);
  };

  const fadeTo = (value, duration, done) => {
    gsap.killTweensOf(fade);
    fade.v = audio.volume;
    gsap.to(fade, {
      v: value,
      duration,
      ease: 'power1.inOut',
      onUpdate: () => (audio.volume = Math.min(1, Math.max(0, fade.v))),
      onComplete: done,
    });
  };

  const play = async () => {
    const a = ensure();
    try {
      await a.play(); // allowed: we are inside a user gesture
      playing = true;
      fileMissing = false;
      fadeTo(cfg.volume, 1.6);
    } catch (err) {
      playing = false;
      if (!fileMissing) toast('Tap the music button to start the music');
    }
    render();
  };

  const pause = () => {
    if (!audio) return;
    playing = false;
    render();
    fadeTo(0, 0.9, () => audio.pause());
  };

  btn.addEventListener('click', () => (playing ? pause() : play()));

  // Pause while the tab is hidden, resume when visitor returns.
  document.addEventListener('visibilitychange', () => {
    if (!audio) return;
    if (document.hidden && playing) {
      resumeAfterHide = true;
      audio.pause();
    } else if (!document.hidden && resumeAfterHide) {
      resumeAfterHide = false;
      audio.play().catch(() => {});
    }
  });

  return { play, pause, isPlaying: () => playing };
}
