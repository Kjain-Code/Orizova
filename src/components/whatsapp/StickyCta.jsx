import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa';
import { FiX } from 'react-icons/fi';
import { WA_API_CTA, WA_API_FORM_ID } from '../../data/site/whatsappApi';

/* Bar at the bottom of the WhatsApp pages. Shows after the hero, steps aside
   while the form is on screen, and stays closed for the visit once dismissed.
   On phones `body.wa-bar` hides the floating contact buttons, so they never pile up. */
const KEY = 'orz-wa-bar-closed';
const wasClosed = () => { try { return !!sessionStorage.getItem(KEY); } catch (e) { return false; } };

const StickyCta = ({ to, waHref, text }) => {
  const [show, setShow] = useState(false);
  const [closed, setClosed] = useState(false);

  useEffect(() => {
    if (wasClosed()) { setClosed(true); return undefined; }
    if (!('IntersectionObserver' in window)) return undefined;
    const onScreen = new Set();
    const watched = [document.querySelector('.pb'), document.getElementById(WA_API_FORM_ID), document.querySelector('.cta-band'), document.querySelector('.footer, .lp-foot')].filter(Boolean);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target)));
      setShow(onScreen.size === 0);
    });
    watched.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const visible = show && !closed;
  useEffect(() => {
    document.body.classList.toggle('wa-bar', visible);
    return () => document.body.classList.remove('wa-bar');
  }, [visible]);

  if (!visible) return null;
  const close = () => {
    try { sessionStorage.setItem(KEY, '1'); } catch (e) { /* storage blocked */ }
    setClosed(true);
  };
  return (
    <div className="wb" role="region" aria-label="Get a quote">
      <p>{text}</p>
      <Link to={to} className="wb-btn" data-cta="wa_sticky_bar">{WA_API_CTA}</Link>
      {waHref && <a href={waHref} target="_blank" rel="noopener noreferrer" className="wb-wa" data-cta="wa_sticky_bar" aria-label="Ask us on WhatsApp"><FaWhatsapp aria-hidden="true" /></a>}
      <button type="button" className="wb-x" onClick={close} aria-label="Close this bar"><FiX aria-hidden="true" /></button>
    </div>
  );
};

export default StickyCta;
