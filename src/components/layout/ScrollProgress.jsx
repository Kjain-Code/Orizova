import React, { useEffect, useRef } from 'react';
import './ScrollProgress.css';

// Slim gradient bar at the top that fills as the visitor scrolls.
// Plain requestAnimationFrame + transform (no animation library) so it adds
// nothing to the initial JavaScript cost.
const ScrollProgress = () => {
  const barRef = useRef(null);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };
    // No measuring on mount: the bar starts at 0 in CSS, and reading the page
    // height while it is still being built forces an extra layout. If the browser
    // restores an old scroll position it fires a scroll event anyway.
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return <div ref={barRef} className="scroll-progress" aria-hidden="true" />;
};

export default ScrollProgress;
