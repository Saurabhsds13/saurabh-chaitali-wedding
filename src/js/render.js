import { esc, formatDate, formatTime, dateParts } from './utils.js';
import { activeEvents, eventInfo, googleUrl } from './calendar.js';
import photoMeta from 'virtual:photo-meta';
import { icons, sprite, use, ganesha, floralCorner, garland, templeArch } from './art.js';

/* ── helpers ──────────────────────────────────────────────────────────── */
/* Real photo sizes (read at build time) drive each frame's shape, so nothing is cropped oddly. */
const IMG_PREFIX = `${import.meta.env.BASE_URL}assets/images/`;
const ratioOf = (src, fallback = 0.8) => {
  const m = photoMeta[String(src).replace(IMG_PREFIX, '')];
  return m ? m.w / m.h : fallback;
};
const shapeOf = (r) => (r < 0.92 ? 'arch' : r <= 1.12 ? 'round' : 'rect');
const LEGACY_RATIO = { portrait: 0.8, tall: 0.667, square: 1, landscape: 1.333, wide: 1.778 };

const chars = (word) =>
  [...word].map((c) => `<span class="ch-wrap"><span class="ch">${esc(c)}</span></span>`).join('');

/** Photo with a graceful fallback when the file hasn't been added yet. */
const photo = ({ src, alt, cls = '', lazy = true, extra = '' }) => `
  <div class="photo ${cls}" ${extra}>
    <img src="${esc(src)}" alt="${esc(alt)}" ${lazy ? 'loading="lazy"' : ''} decoding="async" />
  </div>`;

const mapsHref = (loc) => {
  if (loc.mapsUrl) return loc.mapsUrl;
  if (loc.mapsQuery)
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(loc.mapsQuery)}`;
  return '';
};

const eventById = (d, id) => d.events.find((e) => e.id === id && e.enabled && e.startsAt);

/** "Add to calendar" menu (Google link + .ics download) */
const calMenu = (d, e, cls = '') => `
  <details class="cal ${cls}">
    <summary>${icons.calendar}<span>Add to calendar</span></summary>
    <div class="cal__menu">
      <a href="${esc(googleUrl(eventInfo(d, e)))}" target="_blank" rel="noopener noreferrer">Google Calendar</a>
      <button type="button" data-ics="${esc(e.id)}">Apple Calendar</button>
    </div>
  </details>`;
/* ── sections ─────────────────────────────────────────────────────────── */
function welcome(d, wedding) {
  const w = d.welcome;
  return `
  <div class="welcome" id="welcome" role="dialog" aria-modal="true" aria-label="Welcome to the invitation">
    <div class="welcome__panel welcome__panel--l"></div>
    <div class="welcome__panel welcome__panel--r"></div>
    <div class="welcome__glow"></div>
    <div class="welcome__particles" aria-hidden="true"></div>
    ${floralCorner('welcome__floral welcome__floral--tl')}
    ${floralCorner('welcome__floral welcome__floral--tr')}
    ${floralCorner('welcome__floral welcome__floral--bl')}
    ${floralCorner('welcome__floral welcome__floral--br')}
    <button type="button" class="welcome__music" id="welcome-music" aria-pressed="false" hidden>${icons.music}<span>Play music</span></button>
    <div class="welcome__content">
      <p class="welcome__shloka deva" lang="mr">${esc(w.shloka)}</p>
      <div class="welcome__ganesha">${ganesha}</div>
      <p class="eyebrow welcome__eyebrow">${esc(w.eyebrow)}</p>
      <p class="welcome__names">${esc(d.couple.groom.toUpperCase())} <span class="amp">&amp;</span> ${esc(d.couple.bride.toUpperCase())}</p>
      <p class="welcome__tagline">${esc(w.tagline)}</p>
      <p class="welcome__date">${esc(wedding ? formatDate(wedding.startsAt) : '')}</p>
      <div class="welcome__actions">
        <button type="button" class="btn btn--gold" id="enter-btn">${esc(w.enterLabel)}</button>
        <button type="button" class="link-btn" id="enter-music-btn" hidden>${icons.music}<span>${esc(w.enterWithMusicLabel)}</span></button>
      </div>
    </div>
  </div>`;
}

function header(d) {
  const links = d.nav
    .map((n) => `<li><a href="#${esc(n.target)}" data-nav="${esc(n.target)}">${esc(n.label)}</a></li>`)
    .join('');
  return `
  <header class="site-header" id="site-header">
    <a class="site-header__brand" href="#home" data-nav="home" aria-label="${esc(d.couple.groom)} and ${esc(d.couple.bride)}, home">${esc(d.couple.monogram)}</a>
    <nav class="site-nav" aria-label="Primary"><ul>${links}</ul></nav>
    <div class="site-header__tools">
      <button type="button" class="icon-btn" data-share aria-label="Share invitation">${icons.share}</button>
      <button type="button" class="icon-btn menu-toggle" id="menu-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu">${icons.menu}</button>
    </div>
  </header>
  <div class="mobile-menu" id="mobile-menu" aria-hidden="true">
    <p class="mobile-menu__mono">${esc(d.couple.groom)} <span>&amp;</span> ${esc(d.couple.bride)}</p>
    <ul>${d.nav
      .map(
        (n, i) =>
          `<li style="--i:${i}"><a href="#${esc(n.target)}" data-nav="${esc(n.target)}" tabindex="-1">${esc(n.label)}</a></li>`,
      )
      .join('')}</ul>
    <button type="button" class="btn btn--ghost-light" data-share tabindex="-1">${icons.share}<span>Share invitation</span></button>
  </div>`;
}

function hero(d, wedding) {
  const h = d.hero;
  const dp = wedding ? dateParts(wedding.startsAt) : null;
  const dust = Array.from({ length: 18 }, () => '<i></i>').join('');
  return `
  <section class="hero" id="home" aria-labelledby="hero-title" style="--focus-d:${esc(h.focusDesktop)};--focus-m:${esc(h.focusMobile)}">
    <div class="hero__bg" aria-hidden="true"></div>
    <div class="hero__dust" aria-hidden="true">${dust}</div>

    <div class="hero__visual" data-hero-visual>
      <div class="hero__ring" aria-hidden="true">${use('mandala')}</div>
      <div class="hero__ring hero__ring--inner" aria-hidden="true">${use('mandala')}</div>
      <div class="hero__frame" data-parallax-wrap>
        <img src="${esc(h.image)}" alt="${esc(h.alt)}" decoding="async" fetchpriority="high" data-parallax />
      </div>
      <span class="hero__outline" aria-hidden="true"></span>
      <span class="hero__spark hero__spark--1" aria-hidden="true"></span>
      <span class="hero__spark hero__spark--2" aria-hidden="true"></span>
    </div>

    <div class="hero__content">
      <p class="hero__eyebrow eyebrow" data-hero>${esc(h.eyebrow)}</p>
      <div class="hero__flourish" data-hero aria-hidden="true"><span class="rule"></span>${use('lotus', 'ornament')}<span class="rule"></span></div>
      <h1 class="hero__names" id="hero-title" aria-label="${esc(d.couple.groom)} and ${esc(d.couple.bride)}">
        <span class="hero__name hero__name--a" aria-hidden="true" data-text="${esc(d.couple.groom.toUpperCase())}">${chars(d.couple.groom.toUpperCase())}</span>
        <span class="hero__amp" aria-hidden="true" data-hero><i></i>&amp;<i></i></span>
        <span class="hero__name hero__name--b" aria-hidden="true" data-text="${esc(d.couple.bride.toUpperCase())}">${chars(d.couple.bride.toUpperCase())}</span>
      </h1>
      <p class="hero__invite" data-hero>${h.lines.map(esc).join('<br />')}</p>
      ${
        dp
          ? `<p class="hero__date" data-hero><span class="rule"></span>${esc(dp.day)} ${esc(dp.month.toUpperCase())} ${esc(dp.year)}<span class="rule"></span></p>`
          : ''
      }
    </div>
    <a class="scroll-cue" href="#story" data-nav="story" data-hero aria-label="Scroll to our story"><span>Scroll</span><i></i></a>
  </section>`;
}
function story(d) {
  const s = d.story;
  const people = s.people
    .map(
      (p, i) => `
    <article class="person person--${i + 1}" data-reveal>
      ${photo({ src: p.photo, alt: p.alt, cls: 'photo--arch' })}
      <p class="eyebrow">${esc(p.role)}</p>
      <h3 class="person__name">${esc(p.name)}</h3>
      <p class="person__text">${esc(p.text)}</p>
    </article>`,
    )
    .join('');
  const chapters = s.chapters.length
    ? `<div class="chapters-wrap">
        <h3 class="chapters-title" data-reveal>${esc(s.chaptersHeading || '')}</h3>
        <ol class="chapters">${s.chapters
          .map(
            (c) => `<li class="chapter" data-reveal><span class="chapter__dot" aria-hidden="true"></span><p class="chapter__date">${esc(c.label)}</p><div class="chapter__body"><h4>${esc(c.title)}</h4><p>${esc(c.text)}</p>${c.photos && c.photos.length ? `<div class="chapter__photos${c.photos.length > 2 ? ' chapter__photos--lead' : ''}">${c.photos.map((p) => `<div class="photo chapter__photo" style="--r:${ratioOf(p.src, 0.67).toFixed(3)}"><img src="${esc(p.src)}" alt="${esc(p.alt)}" loading="lazy" decoding="async" /></div>`).join('')}</div>` : ''}</div></li>`,
          )
          .join('')}</ol>
      </div>`
    : '';
  return `
  <section class="section story" id="story" aria-labelledby="story-title">
    <div class="container">
      <header class="section-head" data-reveal>
        ${use('lotus', 'ornament')}
        <h2 id="story-title">${esc(s.heading)}</h2>
        <p class="section-head__sub">${esc(s.subheading)}</p>
        <p class="section-head__lead">${esc(s.intro)}</p>
      </header>
      <div class="story__people">${people}</div>
      <figure class="story__together" data-reveal>
        ${photo({ src: s.together.photo, alt: s.together.alt, cls: 'photo--wide', extra: 'data-parallax-wrap' })}
        <figcaption>${esc(s.together.quote)}</figcaption>
      </figure>
      ${chapters}
    </div>
  </section>`;
}

function memories(d) {
  const g = d.gallery;
  let upright = 0; // upright photos take turns: arch, petal, soft rectangle
  const items = g.items
    .map((it, i) => {
      const isVideo = it.type === 'video';
      const thumb = isVideo ? it.poster : it.src;
      const r = Math.min(1.9, Math.max(0.55, ratioOf(thumb, LEGACY_RATIO[it.ratio] || 0.8)));
      let shape = it.shape || (it.featured ? 'rect' : shapeOf(r));
      if (!it.shape && !it.featured && shape === 'arch') shape = ['arch', 'petal', 'rect'][upright++ % 3];
      return `
      <li class="gallery__item gallery__item--${shape}${it.featured ? ' gallery__item--featured' : ''}${it.mono ? ' gallery__item--mono' : ''}" style="--r:${r.toFixed(3)}" data-reveal>
        <button type="button" class="gallery__btn" data-index="${i}" aria-label="Open ${isVideo ? 'video' : 'photo'} ${i + 1}: ${esc(it.alt)}">
          <img src="${esc(thumb)}" alt="${esc(it.alt)}" loading="lazy" decoding="async" />
          ${isVideo ? `<span class="gallery__play">${icons.play}</span>` : ''}
          ${it.caption ? `<span class="gallery__cap">${esc(it.caption)}</span>` : ''}
        </button>
      </li>`;
    })
    .join('');
  return `
  <section class="section memories" id="memories" aria-labelledby="memories-title">
    <div class="container">
      <header class="section-head section-head--light" data-reveal>
        ${use('blossom', 'ornament')}
        ${g.eyebrow ? `<p class="eyebrow gallery__eyebrow">${esc(g.eyebrow)}</p>` : ''}
        <h2 id="memories-title">${esc(g.heading)}</h2>
        <p class="section-head__sub">${esc(g.subheading)}</p>
      </header>
      <ul class="gallery" id="gallery">${items}</ul>
      <div class="memories__actions" data-reveal>
        <button type="button" class="btn btn--ghost-light" id="slideshow-btn">${icons.play}<span>Play slideshow</span></button>
      </div>
    </div>
  </section>

  <div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" hidden>
    <div class="lightbox__bar">
      <span class="lightbox__count" id="lb-count" aria-live="polite"></span>
      <div class="lightbox__tools">
        <button type="button" class="icon-btn icon-btn--light" id="lb-play" aria-label="Play slideshow">${icons.play}</button>
        <button type="button" class="icon-btn icon-btn--light" id="lb-close" aria-label="Close viewer">${icons.close}</button>
      </div>
    </div>
    <button type="button" class="lightbox__nav lightbox__nav--prev icon-btn icon-btn--light" id="lb-prev" aria-label="Previous">${icons.chevronLeft}</button>
    <div class="lightbox__stage" id="lb-stage"></div>
    <button type="button" class="lightbox__nav lightbox__nav--next icon-btn icon-btn--light" id="lb-next" aria-label="Next">${icons.chevronRight}</button>
    <p class="lightbox__caption" id="lb-caption"></p>
  </div>`;
}

function eventCard(d, e, i) {
  const dp = dateParts(e.startsAt);
  const place = [e.venue, e.location].filter(Boolean).join(', ');
  const target = e.theme === 'haldi' ? 'haldi' : e.theme === 'wedding' ? 'wedding' : '';
  return `
  <li class="tl-item tl-item--${esc(e.theme)} ${i % 2 ? 'is-right' : 'is-left'}" data-reveal>
    <div class="tl-date">
      <span class="tl-date__day">${esc(dp.day)}</span>
      <span class="tl-date__month">${esc(dp.month)} ${esc(dp.year)}</span>
      <span class="tl-date__weekday">${esc(dp.weekday)}</span>
    </div>
    <span class="tl-dot" aria-hidden="true"></span>
    <article class="tl-card">
      <span class="tl-card__motif" aria-hidden="true">${use(e.theme === 'haldi' ? 'marigold' : e.theme === 'wedding' ? 'lotus' : 'blossom')}</span>
      <h3>${esc(e.title)}</h3>
      <ul class="meta">
        <li>${icons.clock}<span>${esc(formatTime(e.startsAt))}</span></li>
        ${place ? `<li>${icons.pin}<span>${esc(place)}</span></li>` : ''}
      </ul>
      ${e.description ? `<p>${esc(e.description)}</p>` : ''}
      ${target ? `<a class="text-link" href="#${target}" data-nav="${target}">View details</a>` : ''}
      ${e.mapsUrl ? `<a class="text-link text-link--map" href="${esc(e.mapsUrl)}" target="_blank" rel="noopener noreferrer">Get directions</a>` : ''}
      ${calMenu(d, e)}
    </article>
  </li>`;
}

function photoBreak(d) {
  const p = d.photoBreak;
  if (!p || !p.src) return '';
  const r = ratioOf(p.src, 1.6);
  const cap = p.caption ? `<figcaption>${esc(p.caption)}</figcaption>` : '';
  // upright photo: show it whole in an arch over a blurred copy of itself (no cropping)
  if (r < 1.15) {
    return `
  <figure class="photo-break photo-break--tall" style="--r:${r.toFixed(3)}" data-reveal>
    <img class="photo-break__bg" src="${esc(p.src)}" alt="" aria-hidden="true" loading="lazy" decoding="async" />
    <div class="photo-break__fg"><img src="${esc(p.src)}" alt="${esc(p.alt)}" loading="lazy" decoding="async" /></div>
    ${cap}
  </figure>`;
  }
  return `
  <figure class="photo-break" data-reveal>
    <div class="photo-break__media" data-parallax-wrap>
      <img src="${esc(p.src)}" alt="${esc(p.alt)}" loading="lazy" decoding="async" data-parallax />
    </div>
    ${cap}
  </figure>`;
}
const youtubeId = (url = '') => {
  const m = String(url).trim().match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([\w-]{11})/) || String(url).trim().match(/^([\w-]{11})$/);
  return m ? m[1] : '';
};

function film(d) {
  const f = d.film;
  const id = f && f.enabled ? youtubeId(f.youtubeUrl) : '';
  if (!id) return '';
  const tall = String(f.aspect || '').replace(/\s/g, '') === '9/16';
  return `
  <section class="section film" id="film" aria-labelledby="film-title">
    <div class="container">
      <header class="section-head section-head--light" data-reveal>
        ${use('lotus', 'ornament')}
        ${f.eyebrow ? `<p class="eyebrow film__eyebrow">${esc(f.eyebrow)}</p>` : ''}
        <h2 id="film-title">${esc(f.heading)}</h2>
        ${f.subheading ? `<p class="section-head__sub">${esc(f.subheading)}</p>` : ''}
      </header>
      <div class="film__stage${tall ? ' film__stage--tall' : ''}" data-reveal>
        <span class="film__corner film__corner--tl" aria-hidden="true"></span>
        <span class="film__corner film__corner--tr" aria-hidden="true"></span>
        <span class="film__corner film__corner--bl" aria-hidden="true"></span>
        <span class="film__corner film__corner--br" aria-hidden="true"></span>
        <div class="film__frame" style="--ratio:${esc(f.aspect || '16 / 9')}">
          <button type="button" class="film__play" data-yt="${esc(id)}" data-title="${esc(f.heading)}" aria-label="${esc(f.playLabel || 'Play the film')}">
            <img class="film__poster" src="https://i.ytimg.com/vi/${esc(id)}/maxresdefault.jpg" data-fallback="https://i.ytimg.com/vi/${esc(id)}/hqdefault.jpg" alt="" loading="lazy" decoding="async" />
            <span class="film__btn">${icons.play}</span>
            <span class="film__label">${esc(f.playLabel || 'Play the film')}</span>
          </button>
        </div>
      </div>
      ${f.caption ? `<p class="film__note" data-reveal>${esc(f.caption)}</p>` : ''}
    </div>
  </section>`;
}

function timeline(d) {
  return `
  <section class="section timeline-section" id="timeline" aria-labelledby="timeline-title">
    <div class="container">
      <header class="section-head" data-reveal>
        ${use('paisley', 'ornament')}
        <h2 id="timeline-title">${esc(d.timeline.heading)}</h2>
        <p class="section-head__sub">${esc(d.timeline.subheading)}</p>
      </header>
      <ol class="timeline" id="timeline-list">
        <span class="timeline__line" aria-hidden="true"><i class="timeline__progress"></i></span>
        ${activeEvents(d).map((e, i) => eventCard(d, e, i)).join('')}
      </ol>
      <p class="timeline__all" data-reveal><button type="button" class="btn btn--burgundy" data-ics="all">${icons.calendar}<span>Save all the dates</span></button></p>
    </div>
  </section>`;
}

function haldi(d) {
  const e = eventById(d, 'haldi');
  if (!e) return '';
  const h = d.haldi;
  const dp = dateParts(e.startsAt);
  const petals = Array.from({ length: 14 }, (_, i) => `<i class="petal petal--${(i % 3) + 1}"></i>`).join('');
  const photos = h.photos
    .map((p, i) => photo({ src: p.src, alt: p.alt, cls: `photo--arch haldi__photo haldi__photo--${i + 1}`, extra: `data-reveal style="--r:${ratioOf(p.src, 0.75).toFixed(3)}"` }))
    .join('');
  return `
  <section class="section haldi" id="haldi" aria-labelledby="haldi-title">
    ${garland()}
    <div class="haldi__sun" aria-hidden="true"></div>
    <div class="haldi__petals" aria-hidden="true">${petals}</div>
    <div class="container">
      <header class="section-head" data-reveal>
        <h2 id="haldi-title"><span class="haldi__word">${esc(h.headingMain)}</span><span class="sr-only"> — </span><span class="haldi__sub">${esc(h.headingSub)}</span></h2>
      </header>
      <dl class="details" data-reveal>
        <div><dt>${icons.calendar}<span class="sr-only">Date</span></dt><dd><strong>${esc(dp.day)} ${esc(dp.month.toUpperCase())} ${esc(dp.year)}</strong><span>${esc(dp.weekday)}</span></dd></div>
        <div><dt>${icons.clock}<span class="sr-only">Time</span></dt><dd><strong>${esc(formatTime(e.startsAt))}</strong><span>Ceremony begins</span></dd></div>
        <div><dt>${icons.pin}<span class="sr-only">Location</span></dt><dd><strong>${esc(e.location.toUpperCase() || e.venue.toUpperCase())}</strong>${e.venue && e.location ? `<span>${esc(e.venue)}</span>` : ''}</dd></div>
      </dl>
      <p class="haldi__desc" data-reveal>${esc(e.description)}</p>
      ${e.mapsUrl ? `<p class="haldi__actions" data-reveal><a class="btn btn--burgundy" href="${esc(e.mapsUrl)}" target="_blank" rel="noopener noreferrer">${icons.navigation}<span>Get directions</span></a></p>` : ''}
      <div class="haldi__cal" data-reveal>${calMenu(d, e)}</div>
      <div class="haldi__photos haldi__photos--${h.photos.length}">${photos}</div>
    </div>
  </section>`;
}

function wedding(d) {
  const e = eventById(d, 'wedding');
  if (!e) return '';
  const w = d.wedding;
  const dp = dateParts(e.startsAt);
  const href = mapsHref(w.location);
  const schedule = (w.schedule || []).filter((s) => s.time && s.title);
  const notes = (w.notes || []).filter((n) => n.title && n.text);
  return `
  <section class="section wedding" id="wedding" aria-labelledby="wedding-title">
    ${garland('garland--royal')}
    <div class="wedding__pattern" aria-hidden="true"></div>
    <div class="wedding__glow" aria-hidden="true"></div>
    <div class="container wedding__inner">
      <header class="section-head section-head--light" data-reveal>
        <p class="deva wedding__deva" lang="mr">${esc(w.shubhVivah)}</p>
        <div class="wedding__flourish" aria-hidden="true"><span class="rule"></span>${use('lotus', 'ornament ornament--lg')}<span class="rule"></span></div>
        <h2 class="wedding__title" id="wedding-title"><span class="rule" aria-hidden="true"></span>${esc(w.heading)}<span class="rule" aria-hidden="true"></span></h2>
        <p class="section-head__sub wedding__sub">${esc(w.headingSub)}</p>
      </header>
      <div class="wedding__stage">
        <div class="wedding__diya wedding__diya--l" aria-hidden="true">${use('diya')}</div>
        <div class="wedding__diya wedding__diya--r" aria-hidden="true">${use('diya')}</div>
        <div class="wedding__arch">
          ${templeArch}
          <div class="wedding__arch-content">
            <p class="wedding__date">${esc(dp.day)} ${esc(dp.month.toUpperCase())} ${esc(dp.year)}</p>
            <p class="wedding__weekday">${esc(dp.weekday)}</p>
            <span class="rule rule--gold"></span>
            <p class="eyebrow wedding__muhurat">${esc(w.muhuratLabel)}</p>
            <p class="wedding__time">${esc(formatTime(e.startsAt))}</p>
            <p class="wedding__venue">${esc(e.venue.toUpperCase())}</p>
            <p class="wedding__desc">${esc(e.description)}</p>
            <p class="deva wedding__blessing" lang="mr">${esc(w.blessing)}</p>
            ${calMenu(d, e, 'cal--light')}
          </div>
        </div>
      </div>
      ${
        schedule.length
          ? `<div class="wedding__schedule" data-reveal>
        <h3>${esc(w.scheduleHeading || 'The Wedding Day')}</h3>
        <ol>${schedule
          .map((s) => `<li><span class="sched__time">${esc(s.time)}</span><div><h4>${esc(s.title)}</h4>${s.text ? `<p>${esc(s.text)}</p>` : ''}</div></li>`)
          .join('')}</ol>
      </div>`
          : ''
      }
      ${
        notes.length
          ? `<div class="wedding__notes" data-reveal>
        <h3>${esc(w.notesHeading || 'Good to Know')}</h3>
        <ul>${notes.map((n) => `<li><h4>${esc(n.title)}</h4><p>${esc(n.text)}</p></li>`).join('')}</ul>
      </div>`
          : ''
      }
      <div class="wedding__divider" data-reveal aria-hidden="true">${use('sprig', 'ornament wedding__sprig')}</div>
      <div class="location" id="location" data-reveal>
        ${photo({ src: w.venuePhoto, alt: w.venuePhotoAlt, cls: 'photo--arch location__photo', extra: 'data-parallax-wrap' })}
        <div class="location__text">
          ${use('paisley', 'ornament ornament--sm')}
          <h3>${esc(w.location.heading)}</h3>
          <p class="location__venue">${esc(e.venue)}</p>
          ${e.location ? `<p class="location__place">${esc(e.location)}</p>` : ''}
          <p class="location__note">${esc(href ? 'Tap below to open directions in Google Maps.' : w.location.text)}</p>
          ${
            href
              ? `<a class="btn btn--gold" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${icons.navigation}<span>Get directions</span></a>`
              : `<span class="btn btn--disabled" role="note">${icons.pin}<span>Directions coming soon</span></span>`
          }
        </div>
      </div>
    </div>
  </section>`;
}
/* ── 7b. Travel & stay + contact ───────────────────────────────────── */
function travel(d) {
  const t = d.travel;
  const c = d.contact;
  const stayEv = eventById(d, 'haldi');

  const dirHref = (r) => {
    if (r.mapsUrl) return r.mapsUrl;
    const dest = r.toEventId ? eventById(d, r.toEventId)?.venue || r.to : r.to;
    if (!r.from || !dest) return '';
    return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(r.from)}&destination=${encodeURIComponent(dest)}`;
  };

  const routes = t.routes
    .map((r) => {
      const href = dirHref(r);
      const facts = [
        r.distance ? `<span class="travel__fact"><strong>${esc(r.distance)}</strong><span>Distance</span></span>` : '',
        r.time ? `<span class="travel__fact"><strong>${esc(r.time)}</strong><span>Travel time</span></span>` : '',
      ]
        .filter(Boolean)
        .join('');
      return `
    <li class="travel__route" data-reveal>
      <div class="travel__route-head">${icons.navigation}<h3>${esc(r.title)}</h3></div>
      ${facts ? `<div class="travel__facts">${facts}</div>` : ''}
      ${r.note ? `<p class="travel__note">${esc(r.note)}</p>` : ''}
      ${href ? `<a class="text-link" href="${esc(href)}" target="_blank" rel="noopener noreferrer">Open in Google Maps</a>` : ''}
    </li>`;
    })
    .join('');

  const waChat = c.phone
    ? `https://wa.me/91${encodeURIComponent(c.phone)}?text=${encodeURIComponent(c.whatsappMessage || '')}`
    : '';
  const telHref = c.phone ? `tel:+91${encodeURIComponent(c.phone)}` : '';

  return `
  <section class="section travel" id="travel" aria-labelledby="travel-title">
    <div class="container">
      <header class="section-head" data-reveal>
        ${use('paisley', 'ornament')}
        <h2 id="travel-title">${esc(t.heading)}</h2>
        <p class="section-head__sub">${esc(t.subheading)}</p>
        <p class="section-head__lead">${esc(t.stayNote)}</p>
      </header>

      <ul class="travel__routes">${routes}</ul>

      <div class="travel__stay" data-reveal>
        ${icons.home}
        <h3>${esc(t.stayHeading)}</h3>
        <p>${esc(t.stayText)}</p>
        ${
          stayEv?.location
            ? `<p class="travel__stay-place">${esc(stayEv.location)}${stayEv.venue ? ` · ${esc(stayEv.venue)}` : ''}</p>`
            : ''
        }
        ${
          stayEv?.mapsUrl
            ? `<p class="travel__stay-actions"><a class="btn btn--burgundy" href="${esc(stayEv.mapsUrl)}" target="_blank" rel="noopener noreferrer">${icons.navigation}<span>Get directions</span></a></p>`
            : ''
        }
      </div>

      ${
        c.phone
          ? `<div class="travel__contact" data-reveal>
        <p class="eyebrow">${esc(c.heading)}</p>
        <h3>${esc(c.name)}</h3>
        <p class="travel__contact-text">${esc(c.text)}</p>
        <p class="travel__contact-num">${esc(c.phoneDisplay || c.phone)}</p>
        <div class="travel__contact-actions">
          ${telHref ? `<a class="btn btn--gold" href="${esc(telHref)}">${icons.phone}<span>Call ${esc(c.name)}</span></a>` : ''}
          ${waChat ? `<a class="btn btn--ghost-light" href="${esc(waChat)}" target="_blank" rel="noopener noreferrer">${icons.whatsapp}<span>WhatsApp ${esc(c.name)}</span></a>` : ''}
        </div>
      </div>`
          : ''
      }
    </div>
  </section>`;
}

function countdown(d) {
  const c = d.countdown;
  const units = ['days', 'hours', 'minutes', 'seconds']
    .map(
      (u) => `
      <div class="cd__unit">
        <span class="cd__num" data-cd="${u}">00</span>
        <span class="cd__label">${u.toUpperCase()}</span>
      </div>`,
    )
    .join('<span class="cd__sep" aria-hidden="true"></span>');
  return `
  <section class="section countdown" id="countdown" aria-labelledby="countdown-title">
    <div class="container">
      <header class="section-head" data-reveal>
        <h2 id="countdown-title">${esc(c.heading)}</h2>
        <p class="section-head__sub" id="cd-sub">${esc(c.subheading)}</p>
      </header>
      <div class="cd" id="countdown-grid" data-reveal role="timer" aria-label="Time remaining until the wedding">${units}</div>
      <p class="sr-only" id="cd-live" aria-live="polite"></p>
    </div>
  </section>`;
}

function family(d) {
  const f = d.family;
  const fams = f.families.filter((x) => x.members.length);
  const rsvp = d.rsvp;
  return `
  <section class="section family" id="family" aria-labelledby="family-title">
    <div class="container family__inner">
      <div class="family__media">
        ${f.photo && f.photo.src ? `<div class="photo family__medallion" data-reveal><img src="${esc(f.photo.src)}" alt="${esc(f.photo.alt)}" loading="lazy" decoding="async" /></div>` : use('lotus', 'ornament ornament--lg')}
      </div>
      <div class="family__body">
        <h2 id="family-title" data-reveal>${esc(f.heading)}</h2>
        <div class="family__text" data-reveal>${f.lines.map((l) => `<p>${esc(l)}</p>`).join('')}</div>
        ${
          fams.length
            ? `<div class="family__list" data-reveal>${fams
                .map((x) => `<div><h3>${esc(x.title)}</h3><p>${x.members.map(esc).join('<br />')}</p></div>`)
                .join('')}</div>`
            : ''
        }
        <p class="family__sign" data-reveal>${esc(f.signOff)}</p>
        <p class="family__names" data-reveal>${esc(d.couple.groom.toUpperCase())} <span class="amp">&amp;</span> ${esc(d.couple.bride.toUpperCase())}</p>
      </div>
      ${
        rsvp?.enabled && d.contact?.phone
          ? `<div class="family__rsvp" data-reveal>
        ${rsvp.image ? `<img class="rsvp__cartoon" src="${esc(rsvp.image)}" alt="${esc(rsvp.imageAlt || '')}" loading="lazy" decoding="async" />` : ''}
        <div class="rsvp__text">
          <p class="eyebrow">${esc(rsvp.heading)}</p>
          <p>${esc(rsvp.text)}</p>
        </div>
        <a class="btn btn--burgundy" href="https://wa.me/91${encodeURIComponent(d.contact.phone)}?text=${encodeURIComponent(rsvp.message)}" target="_blank" rel="noopener noreferrer">${icons.whatsapp}<span>${esc(rsvp.label)}</span></a>
      </div>`
          : ''
      }
    </div>
  </section>`;
}
function finale(d, wedding) {
  const f = d.final;
  const dp = wedding ? formatDate(wedding.startsAt) : '';
  return `
  <section class="final" id="final" aria-labelledby="final-title">
    <div class="final__media" style="--focus:${esc(f.focus || '72% 0%')};--focus-m:${esc(f.focusMobile || '100% 50%')};--top:${esc(f.imageTop || '0%')};--top-m:${esc(f.imageTopMobile || '16%')}"><img src="${esc(f.photo)}" alt="${esc(f.photoAlt)}" loading="lazy" decoding="async" /></div>
    <div class="final__veil"></div>
    <div class="final__sparkles" aria-hidden="true">${Array.from({ length: 12 }, () => '<i></i>').join('')}</div>
    <div class="final__content">
      ${use('lotus', 'ornament ornament--lg final__lotus')}
      <h2 id="final-title" data-final>${esc(f.heading)}</h2>
      <p class="final__thanks" data-final>${esc(f.thanks)}</p>
      <p class="final__sign" data-final>${esc(f.signOff)}<br /><em>${esc(d.couple.groom)} &amp; ${esc(d.couple.bride)}</em></p>
      <p class="final__date" data-final>${esc(dp)}</p>
      <div class="final__actions" data-final>
        <button type="button" class="btn btn--ghost-light" data-share>${icons.share}<span>Share this invitation</span></button>
        <button type="button" class="btn btn--ghost-light" data-share-whatsapp>${icons.whatsapp}<span>Share on WhatsApp</span></button>
      </div>
    </div>
  </section>`;
}

/* ── page ─────────────────────────────────────────────────────────────── */
export function render(d) {
  const wed = eventById(d, d.countdown.targetEventId) || eventById(d, 'wedding');
  return `
  ${sprite}
  ${welcome(d, wed)}
  ${header(d)}
  <main id="main">
    ${hero(d, wed)}
    ${story(d)}
    ${memories(d)}
    ${photoBreak(d)}
    ${film(d)}
    ${timeline(d)}
    ${haldi(d)}
    ${wedding(d)}
    ${travel(d)}
    ${countdown(d)}
    ${family(d)}
    ${finale(d, wed)}
  </main>
  <footer class="site-footer"><p>${esc(d.couple.groom)} &amp; ${esc(d.couple.bride)} · ${esc(wed ? formatDate(wed.startsAt) : '')}</p></footer>

  <div class="floating floating--left">
    <button type="button" class="fab fab--music" id="music-btn" aria-pressed="false" aria-label="Play ${esc(d.audio.label)}" hidden>
      <span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
      <span class="fab__icon fab__icon--music">${icons.music}</span>
    </button>
  </div>
  <div class="floating floating--right">
    <button type="button" class="fab fab--top" id="to-top" aria-label="Back to top">${icons.arrowUp}</button>
  </div>
  <div class="toast" id="toast" role="status" aria-live="polite"></div>`;
}







