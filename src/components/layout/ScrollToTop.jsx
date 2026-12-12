import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Jumps to the top of the page on every route change — without this,
// React Router keeps the previous page's scroll position.
// With a hash (e.g. /contact#audit, used by every "Get Free Audit" button) it
// scrolls to that element instead. Pages load lazily, so it retries briefly
// until the element exists.
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return undefined;
    }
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
