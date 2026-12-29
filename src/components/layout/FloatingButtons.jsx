import React, { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { FaWhatsapp, FaInstagram, FaPhoneAlt } from 'react-icons/fa';
import { FiX } from 'react-icons/fi';
import CONTACT, { whatsappLink, waLink } from '../../data/site/contact';
import { loadRouteMeta, peekRouteMeta } from '../../data/site/routeMeta';
import { enquiryMessage } from '../../data/site/waMessages';
import { isAiVideoPath, AI_VIDEO_MESSAGE } from '../../data/site/aiVideo';
import { isWaApiPath, WA_API_CTA } from '../../data/site/whatsappApi';
import './FloatingButtons.css';

/* The WhatsApp chat opens with a message that says which page the visitor was
   on (e.g. "SEO Company in Noida"), so the first reply can be specific instead
   of "how can we help?". Built from the page H1 (seo.json via routeMeta), so the
   pre-rendered HTML and the browser produce the same link. */
const GENERIC = /^\/(|services|locations|industries|faq|about|contact|thank-you|privacy-policy|terms)$/;
const contextualWaLink = (path, h1) => {
  const own = enquiryMessage(path);
  if (own) return waLink(own);
  if (isAiVideoPath(path)) return waLink(AI_VIDEO_MESSAGE);
  if (!h1 || GENERIC.test(path)) return whatsappLink;
  const topic = h1.split(/ — | – /)[0].trim();
  if (path.startsWith('/blog/')) return waLink(`Hi Orizova Digital, I read your guide "${topic}" and have a question about my business.`);
  if (/^\/(portfolio|case-studies|creative-work)/.test(path)) return waLink(`Hi Orizova Digital, I saw your work ("${topic}") and want something similar for my business.`);
  return waLink(`Hi Orizova, I'm on your "${topic}" page. I want a free audit for my business.`);
};

/* Floating contact stack (bottom right, every page): Instagram, Call,
   WhatsApp — WhatsApp at the bottom as the main one. Clicks are tracked by
   utils/leadTracking.js (one document listener: tel: → phone_click / Meta
   "Contact", wa.me → whatsapp_click), so no onClick is needed here.

   Greeting bubble: shown at most ONCE per session — after 25 s or at 60 %
   scroll, whichever comes first — never on /contact or /thank-you. It is
   remembered in sessionStorage (try/catch: private mode never breaks the page).

   Neither the stack nor the bubble may cover a form or a CTA button: while
   they would overlap one, they fade out of the way. */
const SEEN_KEY = 'orz-greet-shown';
const NO_GREET = /^\/(contact|thank-you|services\/whatsapp-.*)$/; // the WhatsApp API pages have their own bar
const NO_STACK = /^\/(thank-you$|lp\/)/; // ads pages have one call to action
// What the floating UI must never sit on top of.
const AVOID = 'form, .hm-actions, .pb-actions, .cta-buttons, .audit-box-actions, .cta-band .btn-gold, .svc-card--cta';

/* True while `ref` would sit on top of a form or CTA. An IntersectionObserver
   whose root is cut down to the element's own rectangle does the work, so
   nothing is measured (and no layout is forced) while the page loads or scrolls. */
const PAD = 8;
const useOverlap = (ref, path, active) => {
  const [away, setAway] = useState(false);
  useEffect(() => {
    setAway(false);
    if (!active || typeof window === 'undefined' || !('IntersectionObserver' in window)) return undefined;
    let io = null;
    let raf = 0;
    let last = 0;
    let known = new Set();
    const hits = new Set();

    // New forms and buttons appear when lazy sections or a new page render.
    const watch = () => {
      if (!io) return;
      document.querySelectorAll(AVOID).forEach((el) => {
        if (!known.has(el)) { known.add(el); io.observe(el); }
      });
      known.forEach((el) => {
        if (!el.isConnected) { known.delete(el); io.unobserve(el); if (hits.delete(el)) setAway(hits.size > 0); }
      });
    };
    const start = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      if (io) io.disconnect();
      known = new Set();
      hits.clear();
      // offset* ignore the fade-out transform; position: fixed makes them viewport based.
      const { offsetTop: t, offsetLeft: l, offsetWidth: w, offsetHeight: h } = el;
      if (!w || !h) return;
      const W = document.documentElement.clientWidth;
      const H = window.innerHeight;
      const edge = (n) => `${-Math.max(0, Math.round(n - PAD))}px`;
      io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          const r = e.boundingClientRect;
          if (e.isIntersecting && r.width > 0 && r.height > 0) hits.add(e.target); else hits.delete(e.target);
        });
        setAway(hits.size > 0);
      }, { rootMargin: `${edge(t)} ${edge(W - l - w)} ${edge(H - t - h)} ${edge(l)}` });
      watch();
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(start); };
    const onScroll = () => {
      const now = Date.now();
      if (now - last > 400) { last = now; watch(); }
    };
    const t1 = setTimeout(queue, 100); // after the first paint of this page
    const t2 = setTimeout(watch, 700); // after lazy sections render
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      clearTimeout(t1); clearTimeout(t2);
      if (raf) cancelAnimationFrame(raf);
      if (io) io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', queue);
    };
  }, [ref, path, active]);
  return away;
};

const seen = () => { try { return sessionStorage.getItem(SEEN_KEY) === '1'; } catch (e) { return false; } };
const markSeen = () => { try { sessionStorage.setItem(SEEN_KEY, '1'); } catch (e) { /* storage blocked */ } };

const FloatingButtons = () => {
  const { pathname } = useLocation();
  const path = pathname.replace(/(.)\/$/, '$1');
  const [meta, setMeta] = useState(() => ({ path, h1: (peekRouteMeta(path) || {}).h1 }));
  const [greet, setGreet] = useState(false);
  const stackRef = useRef(null);
  const greetRef = useRef(null);

  useEffect(() => {
    let live = true;
    loadRouteMeta(path).then((group) => { if (live) setMeta({ path, h1: (group[path] || {}).h1 }); });
    return () => { live = false; };
  }, [path]);
  const chatLink = contextualWaLink(path, meta.path === path ? meta.h1 : (peekRouteMeta(path) || {}).h1);
  const ai = isAiVideoPath(path);
  const waApi = isWaApiPath(path);
  const noGreet = NO_GREET.test(path);
  // Keep the stack and the bubble off forms and CTA buttons.
  const stackAway = useOverlap(stackRef, path, !NO_STACK.test(path));
  const greetAway = useOverlap(greetRef, path, greet && !noGreet);

  // Greeting: once per session, after 25 s or 60 % scroll.
  useEffect(() => {
    if (noGreet) { setGreet(false); return undefined; }
    if (seen()) return undefined;
    let done = false;
    const show = () => {
      if (done || seen()) return;
      done = true; markSeen(); setGreet(true);
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max >= 0.6) show();
    };
    const t = setTimeout(show, 25000);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { clearTimeout(t); window.removeEventListener('scroll', onScroll); };
  }, [noGreet, path]);

  if (NO_STACK.test(path)) return null;

  return (
    <>
      {greet && !noGreet && (
        <div ref={greetRef} className={`float-greet${greetAway ? ' is-away' : ''}`} role="status" aria-hidden={greetAway || undefined}>
          <button type="button" className="float-greet-close" onClick={() => setGreet(false)} aria-label="Close message" tabIndex={greetAway ? -1 : 0}>
            <FiX aria-hidden="true" />
          </button>
          <p className="float-greet-title">Hi there 👋</p>
          <p className="float-greet-text">{ai || waApi
            ? (waApi ? 'Planning to use the WhatsApp API? Tell us about your business and get a custom quote.' : 'Planning an AI video? Tell us what it’s for — we’ll send a free idea and a fixed quote on WhatsApp.')
            : <>Want more enquiries from Google and Instagram? Get a free Website &amp; Google audit — just say hi on WhatsApp.</>}</p>
          <a href={chatLink} target="_blank" rel="noopener noreferrer" className="float-greet-btn" onClick={() => setGreet(false)} tabIndex={greetAway ? -1 : 0}>
            <FaWhatsapp aria-hidden="true" /> {ai || waApi ? (waApi ? WA_API_CTA : 'Get AI video quote') : <span>Get Free Audit<span className="float-greet-long"> on WhatsApp</span></span>}
          </a>
        </div>
      )}

      <div ref={stackRef} className={`float-stack${stackAway ? ' is-away' : ''}`}>
        <a
          href={CONTACT.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="float-btn float-insta"
          aria-label="Message us on Instagram"
          tabIndex={stackAway ? -1 : 0}
        >
          <FaInstagram aria-hidden="true" />
        </a>
        <a
          href={`tel:${CONTACT.phoneTel}`}
          className="float-btn float-call"
          aria-label="Call Orizova Digital"
          tabIndex={stackAway ? -1 : 0}
        >
          <FaPhoneAlt aria-hidden="true" />
          <span className="float-tooltip">Call {CONTACT.phoneDisplay}</span>
        </a>
        <a
          href={chatLink}
          target="_blank"
          rel="noopener noreferrer"
          className="float-btn float-whatsapp"
          aria-label={waApi ? 'Get a custom quote on WhatsApp' : (ai ? 'Get an AI video quote on WhatsApp' : 'Get a free audit on WhatsApp')}
          tabIndex={stackAway ? -1 : 0}
        >
          <FaWhatsapp aria-hidden="true" />
          <span className="float-tooltip">{waApi ? WA_API_CTA : (ai ? 'Get AI Video Quote' : 'Get Free Audit')}</span>
        </a>
      </div>
    </>
  );
};

export default FloatingButtons;
