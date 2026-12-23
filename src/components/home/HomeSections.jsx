import React from 'react';
import { Link } from 'react-router-dom';
import { m } from 'framer-motion';
import services from '../../data/services/services';
import { industriesIndex } from '../../data/site/industriesIndex';
import { citiesIndex } from '../../data/site/navIndex';
import { tone, toneStyle } from '../../utils/tone';
import './HomeSections.css';

/* How-we-work steps and
   honest "at a glance" numbers (all computed from site data — no invented
   client counts, used on /about). The intro and tracking sections live in
   HomeGrowth.jsx (lazy-loaded on the home page). All visuals are original
   inline SVG: fast, sharp and free of third-party logos. */

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '0px 0px -10% 0px' },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
};

/* ---------- How we work ---------- */
const StepIcon = ({ n }) => {
  const icons = [
    // 1 consultation: chat bubbles
    <g key="1"><rect x="14" y="18" width="40" height="28" rx="10" fill="#8B5CF6" /><path d="M24 46l-2 10 12-10z" fill="#8B5CF6" /><rect x="22" y="27" width="24" height="4" rx="2" fill="#fff" /><rect x="22" y="35" width="16" height="4" rx="2" fill="#fff" opacity=".7" /><rect x="36" y="36" width="34" height="24" rx="9" fill="#F5A623" /><path d="M62 60l3 8-10-8z" fill="#F5A623" /><circle cx="46" cy="48" r="2.5" fill="#fff" /><circle cx="53" cy="48" r="2.5" fill="#fff" /><circle cx="60" cy="48" r="2.5" fill="#fff" /></g>,
    // 2 plan & quote: document with check
    <g key="2"><rect x="20" y="12" width="40" height="54" rx="6" fill="#fff" stroke="#4C0E82" strokeWidth="3" /><rect x="28" y="22" width="24" height="4" rx="2" fill="#4C0E82" /><rect x="28" y="31" width="20" height="4" rx="2" fill="#C4B5FD" /><rect x="28" y="40" width="22" height="4" rx="2" fill="#C4B5FD" /><circle cx="56" cy="56" r="13" fill="#22C55E" /><path d="M50 56l4 4 8-9" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /><text x="26" y="58" fontSize="12" fontWeight="800" fill="#C2650C" fontFamily="Inter, sans-serif">₹</text></g>,
    // 3 build & launch: rocket
    <g key="3"><path d="M40 10c14 8 18 24 14 38H26c-4-14 0-30 14-38z" fill="#4C0E82" /><circle cx="40" cy="30" r="6" fill="#fff" /><path d="M26 48l-8 10 12-2zM54 48l8 10-12-2z" fill="#8B5CF6" /><path d="M32 50h16l-3 10h-10z" fill="#FF6B4A" /><path d="M35 60h10l-5 10z" fill="#F5A623" /></g>,
    // 4 grow & report: chart up
    <g key="4"><rect x="14" y="44" width="12" height="22" rx="3" fill="#C4B5FD" /><rect x="32" y="34" width="12" height="32" rx="3" fill="#8B5CF6" /><rect x="50" y="22" width="12" height="44" rx="3" fill="#4C0E82" /><path d="M12 34l18-12 14 6 22-18" fill="none" stroke="#22C55E" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /><path d="M58 10l9 0 0 9" fill="none" stroke="#22C55E" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" /></g>,
  ];
  return <svg viewBox="0 0 80 80" width="64" height="64" aria-hidden="true" focusable="false">{icons[n]}</svg>;
};

const steps = [
  { title: 'Free audit', desc: 'Ask for a free audit — we reply on WhatsApp within 24 working hours, then review your website and Google listing and send the top fixes.' },
  { title: 'Plan & fixed quote', desc: 'A written plan with scope, timeline and a fixed price — agreed before work starts.' },
  { title: 'Build & launch', desc: 'Website, campaigns and tracking set up, reviewed with you and launched.' },
  { title: 'Grow & report', desc: 'Monthly improvements and a plain report on calls, WhatsApp chats and form enquiries.' },
];

export const HowWeWork = () => (
  <section className="hs-process">
    <div className="container">
      <m.div className="text-center" {...fadeUp}>
        <span className="section-tag">How We Work</span>
        <h2 className="section-title">From First Call to <span>Steady Growth</span></h2>
        <p className="section-subtitle">A simple, transparent process — you always know what is happening and what it costs.</p>
      </m.div>
      <ol className="hs-steps">
        {steps.map((s, i) => (
          <m.li key={s.title} className="hs-step" {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.1 }}>
            <span className="hs-step-circle">
              <StepIcon n={i} />
              <span className="hs-step-num">{String(i + 1).padStart(2, '0')}</span>
            </span>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </m.li>
        ))}
      </ol>
    </div>
  </section>
);

/* ---------- At a glance: honest numbers from our own data ---------- */
export const AtAGlance = () => {
  const items = [
    { value: services.length, suffix: '+', label: 'Services under one roof', desc: 'Websites, apps, SEO, AI search, ads, social, video and branding.', to: '/services', color: '#4C0E82' },
    { value: industriesIndex.length, suffix: '+', label: 'Industries we plan for', desc: 'From clinics and real estate to manufacturers and D2C brands.', to: '/industries', color: '#C2650C' },
    { value: citiesIndex.length, suffix: '+', label: 'Cities with local pages', desc: 'Pan-India clients, with local know-how where it matters.', to: '/locations', color: '#8B5CF6' },
    { value: 100, suffix: '%', label: 'Ownership stays with you', desc: 'Domain, website, ad accounts and data — always in your name.', to: '/about', color: '#16A34A' },
  ];
  return (
    <section className="hs-glance">
      <div className="container">
        <m.div className="text-center" {...fadeUp}>
          <span className="section-tag">At a Glance</span>
          <h2 className="section-title">Orizova Digital <span>in Numbers</span></h2>
        </m.div>
        <div className="hs-glance-grid">
          {items.map((it, i) => (
            <m.div key={it.label} {...fadeUp} transition={{ ...fadeUp.transition, delay: i * 0.08 }}>
              <Link to={it.to} className={`hs-glance-card ${tone(it.color)}`} style={toneStyle(it.color)}>
                <span className="hs-glance-value">{it.value}{it.suffix}</span>
                <span className="hs-glance-label">{it.label}</span>
                <span className="hs-glance-desc">{it.desc}</span>
              </Link>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
};
