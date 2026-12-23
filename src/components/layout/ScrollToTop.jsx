import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

// Off-screen sections are not laid out until they come near the screen (see
// content-visibility in styles/utilities.css). A jump to a #section needs the
// real height of everything above it, so switch that off first.
export const showAllSections = () => document.documentElement.classList.add('no-cv');

// Jumps to the top of the page on every route change — without this,
// React Router keeps the previous page's scroll position.
// With a hash (e.g. /contact#audit, used by every "Get Free Audit" button) it
// scrolls to that element instead. Pages load lazily, so it retries briefly
// until the element exists.
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  const firstVisit = useRef(true);

  useEffect(() => {
    const first = firstVisit.current;
    firstVisit.current = false;
    if (!hash) {
      // A fresh visit already starts at the top. Skipping the call avoids a
      // forced layout during start-up, and doesn't pull back someone who
      // began scrolling before the JavaScript arrived.
      const nav = window.performance && performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
      if (!(first && nav && nav.type === 'navigate')) window.scrollTo(0, 0);
      return undefined;
    }
    showAllSections();
    let tries = 0;
    let timer;
    const go = () => {
      let el = null;
      try { el = document.querySelector(hash); } catch (e) { /* invalid selector */ }
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Desktop only: on phones focusing would pop the keyboard over the form.
        const field = el.querySelector('input, select, textarea');
        const finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
        if (field && finePointer) setTimeout(() => field.focus({ preventScroll: true }), 450);
      } else if (tries < 25) {
        tries += 1;
        timer = setTimeout(go, 120);
      }
    };
    go();
    return () => clearTimeout(timer);
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
