import { $, $$, lockScroll, unlockScroll, toast } from './utils.js';

export function initNavigation(shareData) {
  const header = $('#site-header');
  const toggle = $('#menu-toggle');
  const menu = $('#mobile-menu');
  const toTop = $('#to-top');
  let menuOpen = false;

  /* ── mobile menu ── */
  const setMenu = (open) => {
    if (open === menuOpen) return;
    menuOpen = open;
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', String(!open));
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    header.classList.toggle('is-menu-open', open);
    $$('a, button', menu).forEach((el) => (el.tabIndex = open ? 0 : -1));
    open ? lockScroll() : unlockScroll();
  };
  toggle.addEventListener('click', () => setMenu(!menuOpen));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuOpen) {
      setMenu(false);
      toggle.focus();
    }
  });
  window.matchMedia('(min-width: 62em)').addEventListener('change', (e) => e.matches && setMenu(false));

  /* ── smooth anchor navigation ── */
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const id = link.getAttribute('href').slice(1);
    const target = id ? document.getElementById(id) : null;
    if (!target) return;
    e.preventDefault();
    const wasOpen = menuOpen;
    setMenu(false);
    // wait one frame so the scroll lock is released before scrolling
    requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: wasOpen ? 'auto' : 'smooth', block: 'start' });
      history.replaceState(null, '', `#${id}`);
    });
  });

  /* ── header state + back to top ── */
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('is-solid', y > window.innerHeight * 0.6);
    toTop.classList.toggle('is-visible', y > window.innerHeight * 1.2);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  toTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    history.replaceState(null, '', location.pathname + location.search);
  });

  /* ── active section indicator ── */
  const links = $$('[data-nav]', header);
  const sections = links
    .map((l) => document.getElementById(l.dataset.nav))
    .filter((el, i, arr) => el && arr.indexOf(el) === i);
  const setActive = (id) => {
    $$('[data-nav]', header).forEach((l) => {
      const on = l.dataset.nav === id;
      l.classList.toggle('is-active', on);
      on ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current');
    });
    $$('[data-nav]', menu).forEach((l) => l.classList.toggle('is-active', l.dataset.nav === id));
  };
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => en.isIntersecting && setActive(en.target.id));
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  sections.forEach((s) => io.observe(s));

  /* ── share (Web Share API with clipboard fallback) ── */
  const url = location.href.split('#')[0];
  const share = async () => {
    const payload = { title: shareData.shareTitle, text: shareData.shareText, url };
    try {
      if (navigator.share) {
        await navigator.share(payload);
        return;
      }
    } catch (err) {
      if (err && err.name === 'AbortError') return; // user closed the share sheet
    }
    try {
      await navigator.clipboard.writeText(url);
      toast('Invitation link copied');
    } catch {
      const ta = document.createElement('textarea');
      ta.value = url;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try {
        ok = document.execCommand('copy');
      } catch {
        /* ignore */
      }
      ta.remove();
      toast(ok ? 'Invitation link copied' : url);
    }
  };
  const shareWhatsApp = () => {
    const text = `${shareData.shareText} ${url}`.trim();
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  };
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-share]')) share();
    else if (e.target.closest('[data-share-whatsapp]')) shareWhatsApp();
  });
}
