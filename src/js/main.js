import '../css/fonts.css';
import '../css/variables.css';
import '../css/global.css';
import '../css/sections.css';
import '../css/animations.css';
import '../css/responsive.css';
import '../css/polish.css';

import { weddingData as data } from '../data/weddingData.js';
import { render } from './render.js';
import { $, $$, setTimeZone, adoptInitialLock } from './utils.js';
import { initNavigation } from './navigation.js';
import { initCountdown } from './countdown.js';
import { initAudio } from './audio.js';
import { initGallery } from './gallery.js';
import { initCalendar } from './calendar.js';
import { initFilm } from './film.js';
import { initAnimations, playHeroIntro, initHeroAmbient } from './animations.js';
import { initWelcome } from './welcome.js';
import { petalShower } from './petals.js';
import { initProgress } from './progress.js';

setTimeZone(data.timezone);
adoptInitialLock();

const app = document.getElementById('app');

/* Photos that have not been added yet fall back to an elegant placeholder. */
const markMissing = (img) => {
  const holder = img.closest('.photo, .gallery__item, .hero__frame, .final__media, .photo-break');
  holder?.classList.add('is-missing');
  img.removeAttribute('src');
  img.hidden = true;
};
document.addEventListener('error', (e) => e.target instanceof HTMLImageElement && !e.target.dataset.fallback && markMissing(e.target), true);

app.innerHTML = render(data);

// Catch images that already failed before the listener could see them.
$$('img', app).forEach((img) => img.complete && img.naturalWidth === 0 && img.getAttribute('src') && markMissing(img));

/* Core features first: these never depend on animation. */
initNavigation(data.meta);
initCountdown(data);
initGallery(data.gallery);
initCalendar(data);
const animated = initAnimations();
initHeroAmbient();
/* Only offer music controls when the MP3 has actually been added. */
const hasAudio = async (src) => {
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 2500);
    const res = await fetch(src, { method: 'HEAD', signal: ctrl.signal });
    clearTimeout(timer);
    return res.ok && /audio|octet-stream|mpeg/i.test(res.headers.get('content-type') || '');
  } catch {
    return false;
  }
};
const [entryOk, mainOk] = await Promise.all([hasAudio(data.audio.entry.src), hasAudio(data.audio.main.src)]);
const audio = initAudio(data.audio, { entry: entryOk, main: mainOk });
/* Playing the film pauses the site music (it never resumes by itself). */
initFilm({ onPlay: () => audio.pause() });

/* Welcome-screen music toggle (starts the entry track after a tap) */
const welcomeMusic = $('#welcome-music');
if (welcomeMusic && entryOk) {
  welcomeMusic.hidden = false;
  welcomeMusic.addEventListener('click', () => (audio.isPlaying() ? audio.pause() : audio.play('entry')));
  audio.onChange(({ playing }) => {
    welcomeMusic.setAttribute('aria-pressed', String(playing));
    welcomeMusic.querySelector('span').textContent = playing ? 'Pause music' : 'Play music';
  });
}

initWelcome({
  audioAvailable: mainOk,
  onEnter: (withMusic) => {
    if (audio.hasAny()) $('#music-btn').hidden = false;
    // If entry music is already playing, crossfade into the main track.
    // "Enter with music" starts the main track directly.
    if (audio.isPlaying() || withMusic) audio.switchTo('main');
  },
  onOpening: () => {
    if (animated) playHeroIntro();
    petalShower();
  },
  onDone: () => {
    initProgress();
    // Opening the page via a #section link: jump there after entering.
    const id = location.hash.slice(1);
    const target = id && document.getElementById(id);
    if (target) target.scrollIntoView({ block: 'start' });
  },
});

/* Make sure the hero is never left hidden if the intro cannot run. */
if (!animated) document.documentElement.classList.remove('anim');





