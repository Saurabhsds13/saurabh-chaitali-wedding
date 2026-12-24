/**
 * A thin gold thread down the right edge of the page. It fills as the visitor
 * scrolls, and carries one small dot for each section. Decorative only:
 * hidden from assistive technology and not clickable.
 */
const SECTION_IDS = ['home', 'story', 'memories', 'film', 'timeline', 'haldi', 'wedding', 'travel', 'countdown', 'family', 'final'];

export function initProgress() {
  const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
  if (sections.length < 3) return;

  const root = document.createElement('div');
  root.className = 'thread';
  root.setAttribute('aria-hidden', 'true');
  root.innerHTML = `<span class="thread__fill"></span>${sections.map(() => '<i class="thread__dot"></i>').join('')}`;
  document.body.appendChild(root);

  const fill = root.querySelector('.thread__fill');
  const dots = [...root.querySelectorAll('.thread__dot')];
  let max = 1;
  let tops = [];
  let ticking = false;

  const update = () => {
    ticking = false;
    const y = window.scrollY;
    fill.style.transform = `scaleY(${Math.min(1, Math.max(0, y / max))})`;

    const probe = y + window.innerHeight * 0.4;
    let active = 0;
    tops.forEach((top, i) => {
      if (top <= probe) active = i;
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle('is-past', i <= active);
      dot.classList.toggle('is-active', i === active);
    });
  };

  const measure = () => {
    max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    tops = sections.map((s) => s.getBoundingClientRect().top + window.scrollY);
    dots.forEach((dot, i) => {
      dot.style.top = `${Math.min(100, (tops[i] / max) * 100)}%`;
    });
    update();
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  window.addEventListener('resize', measure);
  // Photos load lazily and change the page height, so re-measure when that happens.
  if ('ResizeObserver' in window) new ResizeObserver(measure).observe(document.body);

  measure();
  requestAnimationFrame(() => root.classList.add('is-on'));
}
