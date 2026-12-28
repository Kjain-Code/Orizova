import React, { useEffect, useRef, useState } from 'react';
import { FiRotateCcw } from 'react-icons/fi';

/* Hero visual of the WhatsApp API pages: a phone where a short chat plays once,
   and glass cards that slide out from behind it when a message triggers
   something. The timeline is plain CSS (WhatsAppHero.css), so it starts at first
   paint and the finished state is in the HTML. JavaScript only adds pointer
   tilt (desktop), scroll parallax and the replay.
   chat: { business, status, messages: [['biz'|'you', text, buttons?]], events: [{ title, text }] } */
const HeroPhone = ({ chat }) => {
  const root = useRef(null);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const el = root.current;
    const section = el && el.closest('.pb');
    if (!section || !window.matchMedia || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const fine = window.matchMedia('(min-width: 992px) and (hover: hover) and (pointer: fine)');
    let raf = 0;
    let visible = true;
    let first = true;
    const next = {};
    const queue = (vars) => {
      Object.assign(next, vars);
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; Object.keys(next).forEach((k) => section.style.setProperty(k, next[k])); });
    };
    const onMove = (e) => {
      if (!fine.matches || e.pointerType === 'touch') return;
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = Math.min(1, (e.clientY / window.innerHeight) * 2 - 1);
      queue({ '--px': x.toFixed(3), '--py': y.toFixed(3) });
    };
    const onLeave = () => queue({ '--px': 0, '--py': 0 });
    const onScroll = () => { if (visible) queue({ '--sy': Math.min(window.scrollY, 1200).toFixed(0) }); };

    // On phones the visual starts below the fold: play it when it is reached.
    const io = new IntersectionObserver(([e]) => {
      if (first && e.isIntersecting) { first = false; io.disconnect(); return; }
      if (first) { first = false; return; }
      if (e.isIntersecting) { setRun((n) => n + 1); io.disconnect(); }
    }, { threshold: 0.35 });
    io.observe(el);
    const io2 = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io2.observe(section);

    section.addEventListener('pointermove', onMove);
    section.addEventListener('pointerleave', onLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      io2.disconnect();
      section.removeEventListener('pointermove', onMove);
      section.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <figure className="wh" ref={root}>
      <div className="wh-scene" key={run} aria-hidden="true">
        <span className="wh-halo" />
        <div className="wh-phone">
          <div className="wh-screen">
            <div className="wh-head"><span className="wh-ava">{chat.business.charAt(0)}</span><span><b>{chat.business}</b><small>{chat.status}</small></span></div>
            <div className="wh-thread">
              {chat.messages.map(([from, text, buttons], i) => (
                <div className={`wh-row wh-row--${from} wh-t${i}`} key={text}>
                  {from === 'biz' && <span className="wh-typing"><i /><i /><i /></span>}
                  <div className="wh-bubble">
                    {text}
                    {buttons && buttons.map((b, n) => <span className={`wh-btn${n === 0 ? ' wh-btn--tap' : ''}`} key={b}>{b}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        {chat.events.map((e, i) => (
          <div className={`wh-card wh-card--${i}`} key={e.title}><div className="wh-glass"><b>{e.title}</b><span>{e.text}</span></div></div>
        ))}
      </div>
      <figcaption>
        <span><strong>Illustration.</strong> A sample chat, not a real customer.</span>
        <button type="button" className="wh-replay" onClick={() => setRun((n) => n + 1)}><FiRotateCcw aria-hidden="true" /> Replay</button>
      </figcaption>
    </figure>
  );
};

/** Soft chat-bubble shapes behind the hero; they drift with pointer and scroll. */
export const HeroShapes = () => (
  <div className="wh-shapes" aria-hidden="true"><i /><i /><i /></div>
);

export default HeroPhone;
