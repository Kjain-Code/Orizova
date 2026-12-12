import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { FaWhatsapp, FaInstagram } from 'react-icons/fa';
import { FiX } from 'react-icons/fi';
import CONTACT, { whatsappLink, waLink } from '../../data/site/contact';
import { loadRouteMeta, peekRouteMeta } from '../../data/site/routeMeta';
import { isAiVideoPath, AI_VIDEO_MESSAGE } from '../../data/site/aiVideo';
import './FloatingButtons.css';

/* The WhatsApp chat opens with a message that says which page the visitor was
   on (e.g. "SEO Company in Noida"), so the first reply can be specific instead
   of "how can we help?". Built from the page H1 (seo.json via routeMeta), so the
   pre-rendered HTML and the browser produce the same link. */
const GENERIC = /^\/(|services|locations|industries|faq|about|contact|thank-you|privacy-policy|terms)$/;
const contextualWaLink = (path, h1) => {
  if (isAiVideoPath(path)) return waLink(AI_VIDEO_MESSAGE);
  if (!h1 || GENERIC.test(path)) return whatsappLink;
  const topic = h1.split(/ — | – /)[0].trim();
  if (path.startsWith('/blog/')) return waLink(`Hi Orizova Digital, I read your guide "${topic}" and have a question about my business.`);
  if (/^\/(portfolio|case-studies|creative-work)/.test(path)) return waLink(`Hi Orizova Digital, I saw your work ("${topic}") and want something similar for my business.`);
  return waLink(`Hi Orizova, I'm on your "${topic}" page. I want a free audit for my business.`);
};

/* Floating contact buttons on every page (Instagram above WhatsApp, bottom
   right), plus a small greeting bubble that appears once the visitor scrolls past
   the first screen (or after 25 s) — like a salesperson saying hello. Closing it hides it for the
   rest of the visit (sessionStorage, wrapped in try/catch so private mode
   never breaks the page). */
const SEEN_KEY = 'orz-greet-closed';

const FloatingButtons = () => {
  const [greet, setGreet] = useState(false);
  const { pathname } = useLocation();
  const path = pathname.replace(/(.)\/$/, '$1');
  const [meta, setMeta] = useState(() => ({ path, h1: (peekRouteMeta(path) || {}).h1 }));
  useEffect(() => {
    let live = true;
    loadRouteMeta(path).then((group) => { if (live) setMeta({ path, h1: (group[path] || {}).h1 }); });
    return () => { live = false; };
  }, [path]);
  const chatLink = contextualWaLink(path, meta.path === path ? meta.h1 : (peekRouteMeta(path) || {}).h1);
  const ai = isAiVideoPath(path);

  useEffect(() => {
    let closed = false;
    try { closed = sessionStorage.getItem(SEEN_KEY) === '1'; } catch (e) { /* storage blocked */ }
    if (closed) return undefined;
    // Don't cover the first screen: say hello once the visitor scrolls past
    // it, or after 25 seconds on the page — whichever comes first.
    let done = false;
    const show = () => { if (!done) { done = true; setGreet(true); } };
    const onScroll = () => { if (window.scrollY > window.innerHeight * 0.8) show(); };
    const t = setTimeout(show, 25000);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { clearTimeout(t); window.removeEventListener('scroll', onScroll); };
  }, []);

  const closeGreet = () => {
    setGreet(false);
    try { sessionStorage.setItem(SEEN_KEY, '1'); } catch (e) { /* storage blocked */ }
  };

  return (
    <>
      <a
        href={CONTACT.instagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="float-btn float-insta"
        aria-label="Message us on Instagram"
      >
        <FaInstagram size={24} />
      </a>

      {greet && (
        <div className="float-greet" role="status">
          <button type="button" className="float-greet-close" onClick={closeGreet} aria-label="Close message">
            <FiX aria-hidden="true" />
          </button>
          <p className="float-greet-title">Hi there 👋</p>
          <p className="float-greet-text">{ai
            ? 'Planning an AI video? Tell us what it’s for — we’ll send a free idea and a fixed quote on WhatsApp.'
            : <>Want more enquiries from Google and Instagram? Get a free Website &amp; Google Visibility Audit — just say hi on WhatsApp.</>}</p>
          <a href={chatLink} target="_blank" rel="noopener noreferrer" className="float-greet-btn" onClick={closeGreet}>
            <FaWhatsapp aria-hidden="true" /> {ai ? 'Get AI video quote on WhatsApp' : 'Get Free Audit on WhatsApp'}
          </a>
        </div>
      )}

      <a
        href={chatLink}
        target="_blank"
        rel="noopener noreferrer"
        className="float-btn float-whatsapp"
        aria-label={ai ? 'Get an AI video quote on WhatsApp' : 'Get a free audit on WhatsApp'}
      >
        <FaWhatsapp size={26} />
        <span className="float-tooltip">{ai ? 'Get AI Video Quote' : 'Get Free Audit'}</span>
      </a>
    </>
  );
};

export default FloatingButtons;
