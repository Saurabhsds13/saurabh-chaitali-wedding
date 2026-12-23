/**
 * All decorative artwork is drawn as inline SVG line-art (no image requests).
 * Shapes use currentColor, so colour is controlled from CSS.
 */

/* â”€â”€ Lucide icons (https://lucide.dev), inlined to avoid an extra dependency â”€â”€ */
const icon = (inner) =>
  `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${inner}</svg>`;

export const icons = {
  menu: icon('<path d="M4 6h16M4 12h16M4 18h16"/>'),
  close: icon('<path d="M18 6 6 18M6 6l12 12"/>'),
  arrowUp: icon('<path d="m5 12 7-7 7 7M12 19V5"/>'),
  chevronLeft: icon('<path d="m15 18-6-6 6-6"/>'),
  chevronRight: icon('<path d="m9 18 6-6-6-6"/>'),
  play: icon('<polygon points="6 3 20 12 6 21 6 3"/>'),
  pause: icon('<rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/>'),
  share: icon('<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98"/>'),
  pin: icon('<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>'),
  clock: icon('<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>'),
  calendar: icon('<path d="M8 2v4M16 2v4"/><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M3 10h18"/>'),
  music: icon('<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>'),
  navigation: icon('<polygon points="3 11 22 2 13 21 11 13 3 11"/>'),
  phone: icon('<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92Z"/>'),
  whatsapp: icon('<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/><path d="M9.2 7.1c.5-.5 1.3-.5 1.8 0l1 .9c.4.4.4 1.1 0 1.5l-.6.6c.6 1 1.4 1.8 2.4 2.4l.6-.6c.4-.4 1.1-.4 1.5 0l.9 1c.5.5.5 1.3 0 1.8-.5.6-1.2 1-2 1-2.5-.3-4.9-2.2-6.3-4.5-.4-.7-.6-1.5-.5-2.3 0-.8.4-1.4 1.2-1.9Z"/>'),
  home: icon('<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M9 22V12h6v10"/>'),
};

/* â”€â”€ Sprite: reusable motifs â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const petals = (n, rx, ry, r, cx = 50, cy = 50) =>
  Array.from(
    { length: n },
    (_, i) =>
      `<ellipse cx="${cx}" cy="${cy - r}" rx="${rx}" ry="${ry}" transform="rotate(${(360 / n) * i} ${cx} ${cy})"/>`,
  ).join('');

export const sprite = `
<svg class="sprite" width="0" height="0" aria-hidden="true" focusable="false" style="position:absolute">
  <defs>
    <symbol id="blossom" viewBox="0 0 100 100">${petals(5, 11, 20, 22)}<circle cx="50" cy="50" r="4"/></symbol>

    <symbol id="marigold" viewBox="0 0 100 100">
      ${petals(18, 6, 13, 34)}${petals(14, 6, 11, 24)}${petals(9, 5, 9, 13)}<circle cx="50" cy="50" r="3"/>
    </symbol>

    <symbol id="mandala" viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="49"/><circle cx="50" cy="50" r="45.5" stroke-dasharray="0.4 2.4"/>
      ${Array.from({ length: 48 }, (_, i) => `<path d="M50 4.5v3.5" transform="rotate(${i * 7.5} 50 50)"/>`).join('')}
      ${petals(12, 4.6, 11, 31)}
      <g transform="rotate(15 50 50)">${petals(12, 3, 7.5, 22)}</g>
      ${petals(24, 1.4, 4, 40)}
      <circle cx="50" cy="50" r="9"/><circle cx="50" cy="50" r="3"/>
    </symbol>
    <symbol id="lotus" viewBox="0 0 120 80">
      <path d="M60 6c13 22 13 48 0 66-13-18-13-44 0-66Z"/>
      <path d="M60 72C40 64 27 42 29 20c17 9 29 29 31 52Z"/>
      <path d="M60 72c20-8 33-30 31-52-17 9-29 29-31 52Z"/>
      <path d="M60 72C32 70 9 54 6 34c21 3 44 17 54 38Z"/>
      <path d="M60 72c28-2 51-18 54-38-21 3-44 17-54 38Z"/>
      <path d="M18 77h84" />
    </symbol>

    <symbol id="paisley" viewBox="0 0 60 84">
      <path d="M30 80C6 74 3 42 19 25c8-8 11-14 11-23 13 13 25 29 23 49-2 16-11 29-23 29Z"/>
      <path d="M30 65c-12-4-13-18-3-28"/>
      <circle cx="33" cy="52" r="2.5"/>
      <path d="M38 30c4 6 6 12 5 19"/>
    </symbol>

    <symbol id="diya" viewBox="0 0 80 90">
      <path d="M40 4c9 11 11 20 0 31-11-11-9-20 0-31Z" fill="currentColor" fill-opacity=".4"/>
      <path d="M40 17c3.5 5 4 9 0 13-4-4-3.5-8 0-13Z"/>
      <path d="M6 44h68c0 17-14 27-34 27S6 61 6 44Z"/>
      <path d="M74 44c5-1 7-5 7-9"/>
      <path d="M26 71l-5 11h38l-5-11M18 82h44"/>
      <path d="M22 54c10 6 26 6 36 0" stroke-dasharray="1 3"/>
    </symbol>
    <symbol id="sprig" viewBox="0 0 120 40">
      <path d="M2 20h116"/>
      <path d="M22 20c4-9 10-12 16-12-2 8-8 12-16 12ZM22 20c4 9 10 12 16 12-2-8-8-12-16-12ZM58 20c4-9 10-12 16-12-2 8-8 12-16 12ZM58 20c4 9 10 12 16 12-2-8-8-12-16-12Z"/>
      <circle cx="96" cy="20" r="5"/>
    </symbol>
  </defs>
</svg>`;

export const use = (id, cls = '') =>
  `<svg class="art ${cls}" aria-hidden="true" focusable="false"><use href="#${id}"/></svg>`;

/* â”€â”€ Lord Ganesha: minimal single-line illustration â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
export const ganesha = `
<svg class="ganesha" viewBox="0 0 200 230" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">
  <circle class="g-halo" cx="100" cy="112" r="98" stroke-width=".8" stroke-dasharray="1 5" />
  <!-- crown -->
  <path class="g-draw" pathLength="1" d="M76 56 82 34l9 11 9-24 9 24 9-11 6 22"/>
  <path class="g-draw" pathLength="1" d="M72 58q28-11 56 0"/>
  <circle class="g-draw" pathLength="1" cx="100" cy="14" r="3"/>
  <!-- face -->
  <path class="g-draw" pathLength="1" d="M74 62c-8 22-4 44 10 60M126 62c8 22 4 44-10 60"/>
  <!-- ears -->
  <path class="g-draw" pathLength="1" d="M75 70C46 54 20 76 27 108c6 24 32 32 52 18"/>
  <path class="g-draw" pathLength="1" d="M125 70c29-16 55 6 48 38-6 24-32 32-52 18"/>
  <path class="g-draw" pathLength="1" d="M70 84c-18-6-32 8-30 24"/>
  <path class="g-draw" pathLength="1" d="M130 84c18-6 32 8 30 24"/>
  <!-- tilak + eyes -->
  <path class="g-draw" pathLength="1" d="M100 68v12"/>
  <path class="g-draw" pathLength="1" d="M84 90q7-5 14 0M102 90q7-5 14 0"/>
  <!-- trunk -->
  <path class="g-draw" pathLength="1" d="M92 96c0 26-4 44-6 58-3 22-26 30-32 14-4-12 8-20 18-12"/>
  <path class="g-draw" pathLength="1" d="M108 96c0 24-3 42-5 54-2 14-12 20-20 14"/>
  <!-- tusk -->
  <path class="g-draw" pathLength="1" d="M118 118c10 12 8 28-4 36"/>
  <!-- shoulders & belly -->
  <path class="g-draw" pathLength="1" d="M78 124c-14 22-22 58-18 98M122 124c14 22 22 58 18 98"/>
  <path class="g-draw" pathLength="1" d="M64 188q36 28 72 0"/>
  <path class="g-draw" pathLength="1" d="M60 222h80"/>
</svg>`;

/* â”€â”€ Floral corner for the welcome screen â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
const leaf = (x, y, rot, s = 1) =>
  `<ellipse cx="${x}" cy="${y}" rx="${16 * s}" ry="${6 * s}" transform="rotate(${rot} ${x} ${y})"/>`;
const bloom = (id, x, y, size, rot = 0) =>
  `<use href="#${id}" x="${x - size / 2}" y="${y - size / 2}" width="${size}" height="${size}" transform="rotate(${rot} ${x} ${y})"/>`;

export const floralCorner = (cls = '') => `
<svg class="floral-corner ${cls}" viewBox="0 0 300 300" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true" focusable="false">
  <path d="M-10 36C70 36 135 80 165 150S205 262 270 292"/>
  <path d="M30 -10C42 60 90 105 150 118"/>
  ${leaf(66, 48, 22)}${leaf(110, 70, 40)}${leaf(150, 108, 60)}${leaf(176, 176, 80, 1.1)}${leaf(206, 236, 60)}
  ${leaf(60, 34, -50)}${leaf(100, 100, 70, .9)}${leaf(36, 46, 70, .8)}
  ${bloom('blossom', 92, 62, 58, 10)}
  ${bloom('blossom', 160, 142, 76, -14)}
  ${bloom('blossom', 214, 244, 52, 24)}
  ${bloom('blossom', 36, 26, 38, 30)}
  ${bloom('blossom', 130, 112, 36, 50)}
</svg>`;

/* â”€â”€ Marigold garland (toran) for the Haldi section â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
export const garland = (cls = '') => {
  const n = 13;
  const flowers = Array.from({ length: n }, (_, i) => {
    const x = 40 + (i * (1120 / (n - 1)));
    const t = i / (n - 1);
    const y = 30 + Math.sin(t * Math.PI) * 38; // gentle drape
    const drop = i % 2 === 0 ? 38 : 22;
    return `
      <path class="garland__string" d="M${x} ${y} v${drop}" />
      <use class="garland__flower" href="#marigold" x="${x - 22}" y="${y + drop - 6}" width="44" height="44"/>
      <use class="garland__flower garland__flower--top" href="#marigold" x="${x - 14}" y="${y - 14}" width="28" height="28"/>`;
  }).join('');
  return `
  <svg class="garland ${cls}" viewBox="0 0 1200 150" preserveAspectRatio="xMidYMin slice" aria-hidden="true" focusable="false">
    <path class="garland__line" d="M0 30 Q600 108 1200 30" fill="none"/>
    ${flowers}
  </svg>`;
};

/* â”€â”€ Temple / mandapa arch frame â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
export const templeArch = `
<svg class="temple-arch" viewBox="0 0 320 420" fill="none" stroke="currentColor" stroke-width="1" preserveAspectRatio="none" aria-hidden="true" focusable="false">
  <path pathLength="1" d="M10 420V170C10 110 70 84 160 12c90 72 150 98 150 158v250"/>
  <path pathLength="1" d="M26 420V176C26 124 78 100 160 36c82 64 134 88 134 140v244"/>
  <path pathLength="1" d="M160 2v10M154 12h12"/>
  <circle pathLength="1" cx="160" cy="2" r="2"/>
</svg>`;


