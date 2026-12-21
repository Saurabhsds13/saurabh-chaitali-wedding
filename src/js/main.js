import '../css/variables.css';
import '../css/global.css';
import '../css/sections.css';
import '../css/animations.css';
import '../css/responsive.css';

import { weddingData as data } from '../data/weddingData.js';
import { render } from './render.js';
import { $, $$, setTimeZone, adoptInitialLock } from './utils.js';
import { initNavigation } from './navigation.js';
import { initCountdown } from './countdown.js';
import { initAudio } from './audio.js';
import { initGallery } from './gallery.js';
import { initAnimations, playHeroIntro } from './animations.js';
import { initWelcome } from './welcome.js';

setTimeZone(data.timezone);
adoptInitialLock();

const app = document.getElementById('app');

/* Photos that have not been added yet fall back to an elegant placeholder. */
const markMissing = (img) => {
  const holder = img.closest('.photo, .gallery__item, .hero__media, .final__media');
  holder?.classList.add('is-missing');
  img.removeAttribute('src');
  img.hidden = true;
};
document.addEventListener('error', (e) => e.target instanceof HTMLImageElement && markMissing(e.target), true);

app.innerHTML = render(data);

// Catch images that already failed before the listener could see them.
$$('img', app).forEach((img) => img.complete && img.naturalWidth === 0 && img.getAttribute('src') && markMissing(img));

/* Core features first: these never depend on animation. */
initNavigation(data.meta);
initCountdown(data);
initGallery(data.gallery);
const audio = initAudio(data.audio);
const animated = initAnimations();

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
const audioAvailable = await hasAudio(data.audio.src);

initWelcome({
  audioAvailable,
  onEnter: (withMusic) => {
    if (audioAvailable) $('#music-btn').hidden = false;
    if (withMusic && audioAvailable) audio.play();
  },
  onOpening: () => {
    if (animated) playHeroIntro();
  },
  onDone: () => {
    // Opening the page via a #section link: jump there after entering.
    const id = location.hash.slice(1);
    const target = id && document.getElementById(id);
    if (target) target.scrollIntoView({ block: 'start' });
  },
});

/* Make sure the hero is never left hidden if the intro cannot run. */
if (!animated) document.documentElement.classList.remove('anim');

