import React, { useEffect, useRef, useState } from 'react';
import { SectionHead } from '../content/ContentBlocks';

/* Heading and intro are in the HTML; the charts load when the visitor is about
   one screen away. The empty box keeps its height, so nothing jumps. */
const WaDashboard = ({ tag, h2, intro }) => {
  const box = useRef(null);
  const [Charts, setCharts] = useState(null);

  useEffect(() => {
    let live = true;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      import('./DashboardCharts').then((m) => { if (live) setCharts(() => m.default); }).catch(() => {});
    }, { rootMargin: '700px 0px' });
    io.observe(box.current);
    return () => { live = false; io.disconnect(); };
  }, []);

  return (
    <div className="loc-block">
      <SectionHead tag={tag} h2={h2} />
      {intro && <p className="loc-text cb-intro">{intro}</p>}
      <div className="wd-box" ref={box}>{Charts && <Charts />}</div>
    </div>
  );
};

export default WaDashboard;
