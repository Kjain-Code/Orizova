import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
// Home is code-split too, so its styles ship in the main stylesheet (same
// order as before, so the cascade doesn't change).
import './components/home/Hero.css';
import './components/home/Services.css';
import './components/home/WhyUs.css';
import './components/sections/Projects.css';
import './components/home/AreasServed.css';
import './components/common/CtaBand.css';
import './components/content/ContentPage.css';
import './components/home/HomeSections.css';
import './components/home/TrustSections.css';
import './components/common/GoalPicker.css';
import reportWebVitals from './reportWebVitals';
import { installLeadTracking } from './utils/leadTracking';
import { captureCampaign } from './utils/campaign';
import { loadRouteMeta } from './data/site/routeMeta';
// Styles for the code-split pages ship in the main stylesheet. The
// pre-rendered HTML only links main.css, so when these lived in lazy chunks the
// page first painted unstyled and then jumped (CLS ≈ 0.43 on desktop).
import './components/common/PageBanner.css';
import './components/content/ContentPage.css';
import './components/content/OfferBlocks.css';
import './components/content/WhatsApp.css';
import './components/whatsapp/WhatsAppHero.css';
import './components/common/AuditForm.css';
import './pages/locations/LocationPage.css';
import './components/common/CtaBand.css';
import './components/sections/About.css';
import './components/sections/Contact.css';
import './components/home/AreasServed.css';
import './components/sections/CreativeWorkSections.css';
import './components/sections/ServicesDetail.css';
import './components/common/GoalPicker.css';
import './components/heroes/PageHeroes.css';
import './pages/work/CaseStudies.css';
import './styles/tones.css';
import './styles/utilities.css';
import './styles/cta.css';
import './components/home/HomeResults.css';
import './components/home/HomeIndustries.css';

// The static SEO tags in each pre-rendered HTML file (marked data-rh) exist for
// crawlers and link previews. Once React is running, react-helmet-async renders
// the live per-page tags itself — remove the static copies so there are no
// duplicates when visitors navigate between pages.
document.querySelectorAll('head [data-rh]').forEach((node) => node.remove());
// Fetch this page's title/description file now, in parallel with the page chunk.
loadRouteMeta(window.location.pathname.replace(/(.)\/$/, '$1'));

// Keep the pre-rendered page content so the first lazy page chunk can show it
// while it downloads (see PageFallback in App.js) — no blank flash.
if (document.querySelector('#root .pb')) document.documentElement.classList.add('pb-static');
const preMain = document.querySelector('#root main');
if (preMain) {
  window.__PRERENDERED_MAIN__ = preMain.innerHTML;
  window.__PRERENDERED_PATH__ = window.location.pathname;
}

// Google Analytics 4 — set REACT_APP_GA_ID=G-XXXXXXX in .env.production.
// Set it in Vercel → Settings → Environment Variables. Loaded after the first paint.
// Pre-rendered pages already carry the tag (scripts/prerender.js); this is
// only a fallback for a page that wasn't pre-rendered.
const GA_ID = process.env.REACT_APP_GA_ID;
if (GA_ID && !window.gtag && !window.__ORZ_GTM__) { // GTM present → GA4 runs inside the container
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); }; // eslint-disable-line prefer-rest-params
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);
  window.addEventListener('load', () => {
    setTimeout(() => {
      const s = document.createElement('script');
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
      document.head.appendChild(s);
    }, 1500);
  });
}

// WhatsApp / call / email clicks → GA4 + Meta Pixel events (src/utils/leadTracking.js).
installLeadTracking();
// Keep UTM / click ids for this visit, so the enquiry email shows the campaign.
captureCampaign();

// Every URL ships fully pre-rendered HTML (scripts/prerender.js). Hydrating it
// — instead of throwing it away and rendering again — keeps the text that is
// already on screen, so the Largest Contentful Paint happens at first paint,
// not after the JavaScript has downloaded and run (big mobile speed win).
const container = document.getElementById('root');
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
if (container.querySelector('main')) {
  ReactDOM.hydrateRoot(container, app, {
    // A small mismatch makes React re-render that part on the client, which is
    // exactly what the old createRoot did for the whole page — so it's safe.
    onRecoverableError: (err) => { if (window.__HYDRATION_DEBUG__) console.warn('[hydration]', err && err.message); },
  });
} else {
  ReactDOM.createRoot(container).render(app);
}

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
