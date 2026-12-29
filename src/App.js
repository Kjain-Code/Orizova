import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AnimatePresence, LazyMotion } from 'framer-motion';

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import FloatingButtons from './components/layout/FloatingButtons';
import { loadRouteMeta } from './data/site/routeMeta';
import { WA_API_SERVICES } from './data/site/whatsappApi';
import ScrollToTop, { showAllSections } from './components/layout/ScrollToTop';
import ScrollProgress from './components/layout/ScrollProgress';
import ScrollReveal from './components/layout/ScrollReveal';
import motionFeatures from './motionFeatures';

// After a new deploy the page files get new names. A tab that was opened
// before the deploy still asks for the old names, the download fails and —
// without this — the page stays blank. So: try again once, and if it still
// fails reload the page (at most once every 30 s) to pick up the new files.
const RELOAD_KEY = 'oz-chunk-reload';
const lazyPage = (load) => lazy(() => load()
  .catch(() => new Promise((resolve) => { setTimeout(resolve, 500); }).then(load))
  .catch((err) => {
    try {
      const last = Number(window.sessionStorage.getItem(RELOAD_KEY) || 0);
      if (Date.now() - last > 30000) {
        window.sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
        window.location.reload();
        return new Promise(() => {}); // keep the fallback on screen until the reload
      }
    } catch (e) { /* storage blocked: fall through to the error message */ }
    throw err;
  }));

/* If a page still can't load, show a short message with a Refresh button
   instead of an empty screen. Resets when the visitor goes to another page. */
class PageErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { failed: false }; }
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidUpdate(prev) {
    if (prev.resetKey !== this.props.resetKey && this.state.failed) this.setState({ failed: false });
  }
  render() {
    if (!this.state.failed) return this.props.children;
    // The page arrived pre-rendered: keep showing that full content.
    if (typeof window !== 'undefined' && window.__PRERENDERED_MAIN__ &&
        window.__PRERENDERED_PATH__ === window.location.pathname) {
      // eslint-disable-next-line react/no-danger
      return <div dangerouslySetInnerHTML={{ __html: window.__PRERENDERED_MAIN__ }} />;
    }
    return (
      <section className="page-load-error container" role="alert">
        <h2>This page didn't load properly</h2>
        <p>Please refresh — it usually works on the second try. You can also reach us on WhatsApp or call anytime.</p>
        <button type="button" className="btn-primary" onClick={() => window.location.reload()}>Refresh page</button>
      </section>
    );
  }
}

const PageArea = () => {
  const { pathname } = useLocation();
  return (
    <PageErrorBoundary resetKey={pathname}>
      <Suspense fallback={<PageFallback />}>
        <AnimatedRoutes />
      </Suspense>
    </PageErrorBoundary>
  );
};

// Every page — Home included — is code-split, so the first download is only
// the shared app shell. The pre-rendered HTML stays on screen while a page's
// own file loads (see PageFallback), so nothing flashes.
const pageLoaders = {
  Home: () => import('./pages/core/Home'),
  ServicesPage: () => import('./pages/services/ServicesPage'),
  ServicePage: () => import('./pages/services/ServicePage'),
  LocationsPage: () => import('./pages/locations/LocationsPage'),
  LocationPage: () => import('./pages/locations/LocationPage'),
  CityServicePage: () => import('./pages/locations/CityServicePage'),
  IndustriesPage: () => import('./pages/industries/IndustriesPage'),
  IndustryPage: () => import('./pages/industries/IndustryPage'),
  BlogIndex: () => import('./pages/blog/BlogIndex'),
  BlogPost: () => import('./pages/blog/BlogPost'),
  FaqPage: () => import('./pages/core/FaqPage'),
  LegalPage: () => import('./pages/core/LegalPage'),
  Portfolio: () => import('./pages/work/Portfolio'),
  PortfolioDetail: () => import('./pages/work/PortfolioDetail'),
  CreativeWork: () => import('./pages/work/CreativeWork'),
  CaseStudies: () => import('./pages/work/CaseStudies'),
  AboutPage: () => import('./pages/core/AboutPage'),
  ContactPage: () => import('./pages/core/ContactPage'),
  ThankYou: () => import('./pages/core/ThankYou'),
  LandingPage: () => import('./pages/core/LandingPage'),
  WhatsAppServicePage: () => import('./pages/services/WhatsAppServicePage'),
  WhatsAppAdsPage: () => import('./pages/core/WhatsAppAdsPage'),
  NotFound: () => import('./pages/core/NotFound'),
};
const Home = lazyPage(pageLoaders.Home);
const ServicesPage = lazyPage(pageLoaders.ServicesPage);
const ServicePage = lazyPage(pageLoaders.ServicePage);
const LocationsPage = lazyPage(pageLoaders.LocationsPage);
const LocationPage = lazyPage(pageLoaders.LocationPage);
const CityServicePage = lazyPage(pageLoaders.CityServicePage);
const IndustriesPage = lazyPage(pageLoaders.IndustriesPage);
const IndustryPage = lazyPage(pageLoaders.IndustryPage);
const BlogIndex = lazyPage(pageLoaders.BlogIndex);
const BlogPost = lazyPage(pageLoaders.BlogPost);
const FaqPage = lazyPage(pageLoaders.FaqPage);
const LegalPage = lazyPage(pageLoaders.LegalPage);
const Portfolio = lazyPage(pageLoaders.Portfolio);
const PortfolioDetail = lazyPage(pageLoaders.PortfolioDetail);
const CreativeWork = lazyPage(pageLoaders.CreativeWork);
const CaseStudies = lazyPage(pageLoaders.CaseStudies);
const AboutPage = lazyPage(pageLoaders.AboutPage);
const ContactPage = lazyPage(pageLoaders.ContactPage);
const ThankYou = lazyPage(pageLoaders.ThankYou);
const NotFound = lazyPage(pageLoaders.NotFound);
const LandingPage = lazyPage(pageLoaders.LandingPage);
const WhatsAppServicePage = lazyPage(pageLoaders.WhatsAppServicePage);
const WhatsAppAdsPage = lazyPage(pageLoaders.WhatsAppAdsPage);
// Top-level landing pages (data/site/landingPages.js).
export const LANDING_SLUGS = ['ai-video-samples', 'global', 'white-label-agency-partner', 'ai-video-ads-dubai-real-estate'];

// ---- Faster clicks: download a page's file before it is needed ----
// When the pointer moves over (or a finger touches) an internal link, start
// loading that page's file, so by the time the click lands it is ready.
// Only links the visitor shows interest in are fetched. (An earlier version
// also downloaded every page file once the browser was idle: about 350 KB of
// JavaScript per visit that most people never used.)
const ROUTE_LOADERS = [
  [/^\/$/, 'Home'],
  [/^\/services\/?$/, 'ServicesPage'],
  [/^\/services\/whatsapp-(business-api|shopify-automation)\/?$/, 'WhatsAppServicePage'],
  [/^\/services\/[^/]+\/?$/, 'ServicePage'],
  [/^\/locations\/?$/, 'LocationsPage'],
  [/^\/locations\/[^/]+\/?$/, 'LocationPage'],
  [/^\/locations\/[^/]+\/[^/]+\/?$/, 'CityServicePage'],
  [/^\/industries\/?$/, 'IndustriesPage'],
  [/^\/industries\/[^/]+\/?$/, 'IndustryPage'],
  [/^\/blog\/?$/, 'BlogIndex'],
  [/^\/blog\/[^/]+\/?$/, 'BlogPost'],
  [/^\/faq\/?$/, 'FaqPage'],
  [/^\/(privacy-policy|terms)\/?$/, 'LegalPage'],
  [/^\/portfolio\/?$/, 'Portfolio'],
  [/^\/portfolio\/[^/]+\/?$/, 'PortfolioDetail'],
  [/^\/creative-work\/?$/, 'CreativeWork'],
  [/^\/case-studies\/?$/, 'CaseStudies'],
  [/^\/about\/?$/, 'AboutPage'],
  [/^\/contact\/?$/, 'ContactPage'],
  [/^\/thank-you\/?$/, 'ThankYou'],
  [/^\/lp\/whatsapp-api\/?$/, 'WhatsAppAdsPage'],
  [/^\/(ai-video-samples|global|white-label-agency-partner|ai-video-ads-dubai-real-estate)\/?$/, 'LandingPage'],
];
const prefetched = new Set();
const prefetchPage = (name) => {
  if (!name || prefetched.has(name) || !pageLoaders[name]) return;
  prefetched.add(name);
  pageLoaders[name]().catch(() => prefetched.delete(name));
};
const prefetchPath = (pathname) => {
  const hit = ROUTE_LOADERS.find(([re]) => re.test(pathname));
  if (hit) prefetchPage(hit[1]);
  loadRouteMeta(pathname.replace(/(.)\/$/, '$1'));
};

const LinkPrefetcher = () => {
  useEffect(() => {
    const onIntent = (e) => {
      const a = e.target && e.target.closest ? e.target.closest('a[href^="/"]') : null;
      if (a) prefetchPath(a.getAttribute('href').split(/[?#]/)[0]);
    };
    const opts = { passive: true, capture: true };
    document.addEventListener('mouseover', onIntent, opts);
    document.addEventListener('touchstart', onIntent, opts);
    document.addEventListener('focusin', onIntent, opts);
    // Before the browser follows a #section link (blog contents, hub menus).
    const onHash = (e) => { if (e.target && e.target.closest && e.target.closest('a[href*="#"]')) showAllSections(); };
    document.addEventListener('click', onHash, true);
    return () => {
      document.removeEventListener('mouseover', onIntent, opts);
      document.removeEventListener('touchstart', onIntent, opts);
      document.removeEventListener('focusin', onIntent, opts);
      document.removeEventListener('click', onHash, true);
    };
  }, []);
  return null;
};

// Meta Pixel: the base script loads lazily from index.html, so SPA route
// changes need their own PageView (the first one is sent by index.html).
const PixelPageView = () => {
  const location = useLocation();
  const first = React.useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    document.documentElement.classList.remove('pb-static');
    if (typeof window.fbq === 'function') window.fbq('track', 'PageView');
  }, [location.pathname]);
  return null;
};

// Animation features load with the app (not as a separate later chunk) so
// animated sections never sit invisible waiting for a download.
const loadMotionFeatures = motionFeatures;

// While a lazy page chunk downloads on the very first visit, keep showing the
// pre-rendered HTML that came with the page (captured in index.js) instead of
// a blank screen. On later in-app navigations it is just an empty spacer.
const PageFallback = () => {
  if (typeof window !== 'undefined' && window.__PRERENDERED_MAIN__ &&
      window.__PRERENDERED_PATH__ === window.location.pathname) {
    // eslint-disable-next-line react/no-danger
    return <div dangerouslySetInnerHTML={{ __html: window.__PRERENDERED_MAIN__ }} />;
  }
  return <div style={{ minHeight: '100vh' }} aria-hidden="true" />;
};

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<ServicesPage />} />
        {WA_API_SERVICES.map((s) => <Route key={s} path={`/services/${s}`} element={<WhatsAppServicePage slug={s} />} />)}
        <Route path="/services/:slug" element={<ServicePage />} />
        <Route path="/locations" element={<LocationsPage />} />
        <Route path="/locations/:city" element={<LocationPage />} />
        <Route path="/locations/:city/:service" element={<CityServicePage />} />
        <Route path="/industries" element={<IndustriesPage />} />
        <Route path="/industries/:slug" element={<IndustryPage />} />
        <Route path="/blog" element={<BlogIndex />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/privacy-policy" element={<LegalPage doc="privacy" />} />
        <Route path="/terms" element={<LegalPage doc="terms" />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/portfolio/:slug" element={<PortfolioDetail />} />
        <Route path="/creative-work" element={<CreativeWork />} />
        <Route path="/case-studies" element={<CaseStudies />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/thank-you" element={<ThankYou />} />
        {LANDING_SLUGS.map((s) => <Route key={s} path={`/${s}`} element={<LandingPage slug={s} />} />)}
        <Route path="/lp/whatsapp-api" element={<WhatsAppAdsPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
};

/* Pages for paid ads (/lp/…) have one job, so they show no menu or footer. */
const SiteChrome = ({ children }) => (/^\/lp\//.test(useLocation().pathname) ? null : children);

/** Everything inside the router. Shared by the browser app and the
 *  build-time pre-renderer (src/ssr-entry.jsx). */
export const AppShell = () => (
  <LazyMotion features={loadMotionFeatures}>
    <ScrollToTop />
    <ScrollProgress />
    <ScrollReveal />
    <PixelPageView />
    <LinkPrefetcher />
    {/* Suspense boundaries let React hydrate the menu, page and footer in
        separate small steps instead of one long task. Nothing here waits. */}
    <Suspense fallback={null}><SiteChrome><Navbar /></SiteChrome></Suspense>
    <main id="main">
      <PageArea />
    </main>
    <Suspense fallback={null}><SiteChrome><Footer /></SiteChrome></Suspense>
    <Suspense fallback={null}><FloatingButtons /></Suspense>
  </LazyMotion>
);

function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
