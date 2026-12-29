import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';

/* Loads the lower visuals of the WhatsApp pages only when the visitor is about
   one screen away, without ever showing an empty box: the pre-rendered HTML
   (with final numbers) stays on screen until the code has arrived. */

const isServer = typeof window === 'undefined';
const gates = {};
const gate = (id) => {
  if (!gates[id]) {
    gates[id] = {};
    gates[id].opened = new Promise((resolve) => { gates[id].open = resolve; });
  }
  return gates[id];
};

/* React finishes a navigation (even to a #section) only when every waiting
   section on the page is ready, so a click must not leave them waiting for a
   scroll: load them all as soon as a link is used. */
if (!isServer) {
  const openAll = () => Object.values(gates).forEach((g) => g.open());
  document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('a[href]')) openAll(); }, true);
  window.addEventListener('popstate', openAll);
}

const cache = {};
const sectionFor = (id, name) => {
  if (!cache[id]) {
    const load = () => import('./sections').then((m) => ({ default: m[name] }));
    cache[id] = lazy(() => (isServer ? load() : gate(id).opened.then(load).catch(() => new Promise((r) => { setTimeout(r, 800); }).then(load))));
  }
  return cache[id];
};

const Near = React.memo(({ id, name, data, minHeight = 600 }) => {
  const box = useRef(null);
  // Copy of the pre-rendered section, in case React has to re-render before the code is here.
  const [html] = useState(() => {
    const el = isServer ? null : document.querySelector(`[data-near="${id}"]`);
    return el ? el.innerHTML : '';
  });
  const Section = sectionFor(id, name);

  useEffect(() => {
    const { open } = gate(id);
    // A link to a #section needs every section in place: the target and the true height above it.
    if (window.location.hash || !('IntersectionObserver' in window)) { open(); return undefined; }
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { io.disconnect(); open(); }
    }, { rootMargin: '900px 0px' });
    io.observe(box.current);
    return () => io.disconnect();
  }, [id]);

  return (
    <div data-near={id} ref={box}>
      {/* eslint-disable-next-line react/no-danger */}
      <Suspense fallback={html ? <div dangerouslySetInnerHTML={{ __html: html }} /> : <div style={{ minHeight }} />}>
        <Section {...data} />
      </Suspense>
    </div>
  );
});

export default Near;
