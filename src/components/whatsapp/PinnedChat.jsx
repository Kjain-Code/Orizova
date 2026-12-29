import React, { useEffect, useRef, useState } from 'react';
import { SectionHead, Inline } from '../content/ContentBlocks';
import ChatRows from './ChatRows';
import { enterClass, useEnter } from './motion';

/* A customer's whole journey as one WhatsApp thread. Wide screens: the phone
   stays pinned while the stages scroll past, and its chat changes with them.
   Phones: each stage shows its own chat. The text of every chat is always in
   the page; the pinned phone is only a picture of it (aria-hidden).
   stages: [{ when, what, category, messages }] */

const StageChat = ({ messages }) => {
  const ref = useRef(null);
  const phase = useEnter(ref);
  return (
    <div className={`wp-chat${enterClass(phase)}`} ref={ref}>
      <div key={phase}><ChatRows messages={messages} spoken /></div>
    </div>
  );
};

const PinnedChat = ({ tag, h2, intro, name, business, stages }) => {
  const [active, setActive] = useState(0);
  const items = useRef([]);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    // A thin line across the middle of the screen: the stage on it is active.
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(items.current.indexOf(e.target)); });
    }, { rootMargin: '-48% 0px -51% 0px' });
    items.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="loc-block">
      <SectionHead tag={tag} h2={h2} />
      {intro && <p className="loc-text cb-intro"><Inline text={intro} /></p>}
      <p className="wv-label"><strong>Illustration.</strong> A sample chat with {business}, not a real customer.</p>
      <div className="wp">
        <ol className="wp-stages">
          {stages.map((s, i) => (
            <li key={s.when} className={i === active ? 'is-active' : ''} ref={(el) => { items.current[i] = el; }}>
              <div className="wp-text">
                <span className="wp-n" aria-hidden="true">{i + 1}</span>
                <h3>{s.when}</h3>
                <p>{s.what}</p>
                <p className="wp-cat">Billed by Meta as <strong>{s.category}</strong></p>
              </div>
              <StageChat messages={s.messages} />
            </li>
          ))}
        </ol>
        <div className="wp-side" aria-hidden="true">
          <div className="wp-pin">
            <span className="wp-glow" />
            <div className="wh-phone wp-phone">
              <div className="wh-screen">
                <div className="wh-head"><span className="wh-ava">{name.charAt(0)}</span><span><b>{name}</b><small>Business account</small></span></div>
                <div className="wh-thread" key={active}><ChatRows messages={stages[active].messages} /></div>
              </div>
            </div>
            <div className="wp-dots">{stages.map((s, i) => <i key={s.when} className={i === active ? 'is-on' : ''} />)}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PinnedChat;
