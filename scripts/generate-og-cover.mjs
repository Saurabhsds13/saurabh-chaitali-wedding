/**
 * Generates public/assets/images/hero/og-cover.jpg
 *
 * Style matches the reference: couple photo fills the left ~58% of the frame,
 * a warm dark panel with a subtle burgundy gradient covers the right side,
 * and an SVG overlay renders the gold names, heart divider, "January 2027"
 * heading and a full calendar grid with the wedding date (2) circled.
 *
 * Run:  node scripts/generate-og-cover.mjs
 * (sharp is already a devDependency)
 */

import sharp from 'sharp';
import fs from 'node:fs';

const W = 1200;
const H = 630;
const OUT = 'public/assets/images/hero/og-cover.jpg';
const PHOTO = 'public/assets/images/prewedding/prewedding-01.jpeg';

/* ── 1. Resize + crop the couple photo to fill left 60% of the canvas ── */
const photoW = Math.round(W * 0.60);
const coupleRaw = await sharp(PHOTO)
  .rotate()                              // honour EXIF orientation
  .resize(photoW, H, { fit: 'cover', position: 'centre' })
  .toBuffer();

/* ── 2. Build the right-panel SVG overlay (730 × 630 logical space) ─── */
// Calendar data for January 2027
// Jan 1 2027 = Friday (day index 5, Sun=0)
const MONTH    = 'January 2027';
const WEDDING_DAY = 2;         // Saturday
const DAYS_IN_MONTH = 31;
const FIRST_DOW = 5;           // 0=Sun … 6=Sat
const DAYS_ROW  = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// Build rows of calendar cells
const cells = [];
let col = FIRST_DOW;
for (let d = 1; d <= DAYS_IN_MONTH; d++) {
  cells.push({ d, col: col % 7 });
  col++;
}

const CELL_W  = 68;
const CELL_H  = 60;
const CAL_X   = 60;    // left margin inside the right panel
const CAL_Y   = 290;   // top of the day-name row
const PANEL_W = W - photoW;   // 480px

// build header row (day names)
const headerCells = DAYS_ROW.map((name, i) =>
  `<text x="${CAL_X + i * CELL_W + CELL_W / 2}" y="${CAL_Y}"
   text-anchor="middle" font-family="Georgia,serif" font-size="22"
   fill="#c9a96e" opacity="0.85">${name}</text>`
).join('');

// build day cells — each on its correct column
let rowNum = 0;
const prevCol = { v: -1 };
const dayCells = cells.map(({ d, col: c }) => {
  if (c === 0 && d !== 1) rowNum++;
  if (d === 1 && c !== 0) rowNum = 0;
  const cx = CAL_X + c * CELL_W + CELL_W / 2;
  const cy = CAL_Y + 46 + (rowNum + 1) * CELL_H;

  if (d === WEDDING_DAY) {
    // heart-circle highlight matching reference image
    return `
      <circle cx="${cx}" cy="${cy - 10}" r="26" fill="none" stroke="#b99a62" stroke-width="2.5"/>
      <text x="${cx}" y="${cy}" text-anchor="middle"
        font-family="Georgia,serif" font-size="30" font-weight="bold" fill="#b99a62">${d}</text>`;
  }
  return `<text x="${cx}" y="${cy}" text-anchor="middle"
    font-family="Georgia,serif" font-size="28" fill="#e8d9c0">${d}</text>`;
}).join('');

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${PANEL_W}" height="${H}">
  <defs>
    <!-- dark warm background for the panel -->
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#2a0e18"/>
      <stop offset="100%" stop-color="#1a080f"/>
    </linearGradient>
    <!-- left fade to blend into the photo -->
    <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%"   stop-color="#1a080f" stop-opacity="0"/>
      <stop offset="30%"  stop-color="#1a080f" stop-opacity="0.82"/>
      <stop offset="100%" stop-color="#1a080f" stop-opacity="1"/>
    </linearGradient>
    <linearGradient id="rule" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%"   stop-color="#b99a62" stop-opacity="0"/>
      <stop offset="20%"  stop-color="#b99a62" stop-opacity="1"/>
      <stop offset="80%"  stop-color="#b99a62" stop-opacity="1"/>
      <stop offset="100%" stop-color="#b99a62" stop-opacity="0"/>
    </linearGradient>
  </defs>

  <!-- solid dark background -->
  <rect width="${PANEL_W}" height="${H}" fill="url(#bg)"/>
  <!-- subtle left-edge blend -->
  <rect width="${PANEL_W}" height="${H}" fill="url(#fade)"/>

  <!-- ── Names ── -->
  <!-- italic serif script names, stacked -->
  <text x="${PANEL_W / 2}" y="98"
    text-anchor="middle" font-family="Georgia,'Times New Roman',serif"
    font-style="italic" font-size="62" fill="#e8d9c0" letter-spacing="1">Saurabh</text>

  <!-- ampersand -->
  <text x="${PANEL_W / 2}" y="145"
    text-anchor="middle" font-family="Georgia,serif"
    font-style="italic" font-size="34" fill="#b99a62">&amp;</text>

  <text x="${PANEL_W / 2}" y="198"
    text-anchor="middle" font-family="Georgia,'Times New Roman',serif"
    font-style="italic" font-size="62" fill="#e8d9c0" letter-spacing="1">Chaitali</text>

  <!-- ── thin gold rule + heart ── -->
  <rect x="${CAL_X}" y="218" width="${PANEL_W - CAL_X * 2}" height="1" fill="url(#rule)"/>
  <!-- heart SVG path centred -->
  <path d="M${PANEL_W / 2 - 11} 234 c0-6 9-6 9 0 0-6 9-6 9 0 0 5-9 11-9 14-0-3-9-9-9-14z"
    fill="none" stroke="#b99a62" stroke-width="1.8"/>
  <rect x="${CAL_X}" y="254" width="${PANEL_W - CAL_X * 2}" height="1" fill="url(#rule)"/>

  <!-- ── Month heading ── -->
  <text x="${PANEL_W / 2}" y="284"
    text-anchor="middle" font-family="Georgia,'Times New Roman',serif"
    font-size="38" fill="#e8d9c0" letter-spacing="2">${MONTH}</text>

  <!-- ── Calendar day names ── -->
  ${headerCells}

  <!-- thin line under day names -->
  <rect x="${CAL_X}" y="${CAL_Y + 10}" width="${PANEL_W - CAL_X * 2}" height="0.8" fill="#b99a62" opacity="0.4"/>

  <!-- ── Calendar day numbers ── -->
  ${dayCells}
</svg>`;

const svgBuf = Buffer.from(svg);

/* ── 3. Composite: photo on the left, SVG panel on the right ─────── */
const cover = await sharp({
  create: { width: W, height: H, channels: 3, background: '#1a080f' },
})
  .composite([
    { input: coupleRaw,  left: 0,      top: 0 },
    { input: svgBuf,     left: photoW, top: 0 },
  ])
  .jpeg({ quality: 88, mozjpeg: true })
  .toBuffer();

fs.writeFileSync(OUT, cover);
const kb = Math.round(cover.length / 1024);
const meta = await sharp(OUT).metadata();
console.log(`✓  ${OUT}`);
console.log(`   ${meta.width}×${meta.height}  ${kb} KB`);
if (kb > 300) console.warn('   ⚠  File is over 300 KB — consider lowering quality or resizing the photo crop.');
