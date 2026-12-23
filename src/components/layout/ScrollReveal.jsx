import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/* Site-wide micro-interactions for content pages, with zero extra libraries:
   1. Scroll reveal — blocks and cards below the fold fade/slide in, with a
      small stagger between siblings. Only elements that start BELOW the fold
      are hidden, so nothing visible on first paint ever flickers, and the
      pre-rendered HTML (no JS) always shows everything.
   2. Cursor spotlight — cards with class "spot" get a soft glow that follows
      the pointer (CSS vars --mx / --my). */

const SELECTOR = [
  '.sh', '.cb-prose', '.cb-split-left', '.cb-chips-block',
  '.cb-card', '.cb-step', '.cb-checks li', '.cb-faq', '.cb-work-card',
  '.blog-card', '.svc-group', '.content-section .loc-service',
].join(',');

const ScrollReveal = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let io;
    const timer = setTimeout(() => {
      const fold = window.innerHeight * 0.92;
      const seen = new WeakSet();
      // The observer reports every element's position once, right after the
      // browser's own layout. Using that report (instead of measuring 100+
      // elements here) means no forced layout. Sections skipped by
      // content-visibility report an empty box: they are off screen.
      io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          const el = e.target;
          const first = !seen.has(el);
          seen.add(el);
          if (e.isIntersecting) {
            if (el.classList.contains('rv')) el.classList.add('rv-in');
            io.unobserve(el);
          } else if (first && !el.classList.contains('rv') && (e.boundingClientRect.top >= fold || !e.boundingClientRect.height)) {
            const idx = el.parentElement ? Math.max(0, Array.prototype.indexOf.call(el.parentElement.children, el)) : 0;
            el.style.setProperty('--rv-delay', `${Math.min(idx, 4) * 0.05}s`);
            el.classList.add('rv');
          }
        });
      }, { rootMargin: '0px 0px 12% 0px', threshold: 0 });
      document.querySelectorAll(SELECTOR).forEach((el) => io.observe(el));
    }, 60); // wait for the page transition to mount

    return () => {
      clearTimeout(timer);
      if (io) io.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    // Pointer events can fire several times per frame; update the glow at
    // most once per animation frame (same visual, less main-thread work).
    let raf = 0;
    let last = null;
    const apply = () => {
      raf = 0;
      const e = last;
      const card = e && e.target.closest && e.target.closest('.spot');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    const onMove = (e) => {
      if (e.pointerType === 'touch') return; // no hover glow on touch screens
      last = e;
      if (!raf) raf = requestAnimationFrame(apply);
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      document.removeEventListener('pointermove', onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return null;
};

export default ScrollReveal;
