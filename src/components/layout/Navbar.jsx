import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  FiMenu, FiX, FiChevronDown, FiArrowRight, FiMonitor, FiSmartphone, FiTrendingUp,
  FiPenTool, FiSearch, FiShoppingCart, FiInstagram, FiFacebook, FiLinkedin, FiTarget, FiMousePointer, FiMapPin, FiVideo, FiCpu, FiFilm, FiMessageCircle,
} from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { whatsappLink } from '../../data/site/contact';
import services, { allServices } from '../../data/services/services';
import { INDUSTRY_COUNT, focusIndustries } from '../../data/site/navIndex';
import { tone, toneStyle } from '../../utils/tone';
import './Navbar.css';
import logo from '../../assets/logo-small.webp';

// Specialised sub-pages (e.g. AI UGC videos) listed under their main service.
const childrenOf = (slug) => allServices.filter((s) => s.parent === slug);
// Chips under the "Build" services, so every Build item has them (not just
// one). A chip links to its own page only when that page exists; otherwise
// it links to the parent service page.
const BUILD_CHIPS = {
  'website-development': [['Business Websites', 'website-development'], ['Landing Pages', 'website-development'], ['Clinic Websites', 'clinic-website-development']],
  'ecommerce-solutions': [['Shopify', 'ecommerce-solutions'], ['WooCommerce', 'ecommerce-solutions']],
  'app-development': [['Android & iOS', 'app-development']],
};
const pageExists = (slug) => allServices.some((s) => s.slug === slug);
const chipsOf = (slug) => (BUILD_CHIPS[slug]
  ? BUILD_CHIPS[slug].map(([label, to]) => ({ label, slug: pageExists(to) ? to : slug }))
  : childrenOf(slug).map((c) => ({ label: c.title.replace(/^AI /, ''), slug: c.slug })));

const ICONS = {
  FiMonitor, FiSmartphone, FiTrendingUp, FiPenTool, FiSearch, FiShoppingCart,
  FiInstagram, FiTarget, FiMousePointer, FiMapPin, FiVideo, FiCpu, FiFilm, FiFacebook, FiLinkedin, FiMessageCircle,
};
const GROUPS = [
  { name: 'Build', note: 'Websites, stores & apps' },
  { name: 'Grow', note: 'SEO, ads & social' },
  { name: 'Create', note: 'Video, AI video & branding' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileSvcOpen, setMobileSvcOpen] = useState(false);
  const [mobileIndOpen, setMobileIndOpen] = useState(false);
  const closeTimer = React.useRef(null);
  const svcLink = React.useRef(null);
  const escaped = React.useRef(false);
  const { pathname } = useLocation();

  // close menus whenever the page changes
  useEffect(() => { setMegaOpen(false); setMenuOpen(false); }, [pathname]);

  const openMega = () => { clearTimeout(closeTimer.current); setMegaOpen(true); };
  const closeMega = () => { clearTimeout(closeTimer.current); closeTimer.current = setTimeout(() => setMegaOpen(false), 220); };
  // Escape closes the menu and puts the focus back on "Services" without reopening it.
  const onMegaKey = (e) => {
    if (e.key !== 'Escape' || !megaOpen) return;
    escaped.current = true;
    clearTimeout(closeTimer.current);
    setMegaOpen(false);
    if (svcLink.current) svcLink.current.focus();
    escaped.current = false;
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', to: '/' },
    { name: 'Services', to: '/services' },
    { name: 'Industries', to: '/industries' },
    { name: 'Portfolio', to: '/portfolio' },
    { name: 'Case Studies', to: '/case-studies' },
    { name: 'Creative Work', to: '/creative-work' },
    { name: 'Blog', to: '/blog' },
    { name: 'About', to: '/about' },
    // `wide`: shown in the desktop bar only on wide screens (no room at 1141–1320px); always in the mobile menu.
    { name: 'Global', to: '/global', wide: true },
    { name: 'Contact', to: '/contact' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} aria-label="Main navigation">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-logo" onClick={() => setMenuOpen(false)}>
          <img src={logo} alt="Orizova Digital home" width="68" height="50" fetchPriority="high" className="navbar-logo-img" />
        </Link>

        <ul className="navbar-links">
          {navLinks.map((link) => link.name === 'Services' ? (
            <li
              key={link.name}
              className={`has-mega ${megaOpen ? 'is-open' : ''}`}
              onMouseEnter={openMega}
              onMouseLeave={closeMega}
              onFocus={() => { if (!escaped.current) openMega(); }}
              onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) closeMega(); }}
              onKeyDown={onMegaKey}
            >
              <NavLink
                ref={svcLink}
                to={link.to}
                className={({ isActive }) => `nav-link nav-link--mega ${isActive || pathname.startsWith('/services') ? 'active' : ''}`}
                aria-haspopup="true"
                aria-expanded={megaOpen}
              >
                {link.name} <FiChevronDown className="nav-caret" aria-hidden="true" />
              </NavLink>
              <div className="mega" role="region" aria-label="Services menu">
                <div className="mega-panel">
                <div className="mega-inner">
                  {GROUPS.map((g) => (
                    <div className={`mega-col mega-col--${g.name.toLowerCase()}`} key={g.name}>
                      <p className="mega-head">{g.name}<span>{g.note}</span></p>
                      <ul>
                        {services.filter((x) => x.group === g.name).map((x) => {
                          const Icon = ICONS[x.icon] || FiArrowRight;
                          return (
                            <li key={x.slug}>
                              <Link to={`/services/${x.slug}`} className="mega-item" onClick={() => setMegaOpen(false)}>
                                <span className={`mega-ico ${tone(x.color)}`} style={toneStyle(x.color)}><Icon aria-hidden="true" /></span>
                                <span className="mega-txt">
                                  <strong>{x.title}</strong>
                                  <small>{x.shortDesc}</small>
                                </span>
                              </Link>
                              {chipsOf(x.slug).length > 0 && (
                                <div className="mega-kids">
                                  {chipsOf(x.slug).map((c) => (
                                    <Link key={c.label} to={`/services/${c.slug}`} className="mega-kid" onClick={() => setMegaOpen(false)}>
                                      {c.label}
                                    </Link>
                                  ))}
                                </div>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
                  <div className="mega-side">
                    <p className="mega-head mega-head--light">By industry</p>
                    <ul className="mega-ind">
                      {focusIndustries.map((i) => (
                        <li key={i.slug}><Link to={`/industries/${i.slug}`} onClick={() => setMegaOpen(false)}>{i.label} <FiArrowRight aria-hidden="true" /></Link></li>
                      ))}
                      <li><Link to="/industries" onClick={() => setMegaOpen(false)}>All {INDUSTRY_COUNT} industries <FiArrowRight aria-hidden="true" /></Link></li>
                    </ul>
                    <div className="mega-cta">
                      <strong>Not sure where to start?</strong>
                      <span>Tell us your goal — we&apos;ll suggest the right mix, free.</span>
                      <a href={whatsappLink} target="_blank" rel="noopener noreferrer"><FaWhatsapp aria-hidden="true" /> WhatsApp us</a>
                    </div>
                  </div>
                </div>
                <div className="mega-foot">
                  <Link to="/services" onClick={() => setMegaOpen(false)}>View all services <FiArrowRight aria-hidden="true" /></Link>
                  <span>Websites · SEO · Google &amp; Meta Ads · Social Media · Video — for businesses across India</span>
                </div>
                </div>
              </div>
            </li>
          ) : (
            <li key={link.name} className={link.wide ? 'nav-wide' : undefined}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="navbar-actions">
          <Link to="/contact#audit" className="navbar-audit" data-cta="navbar_audit">
            Get Free Audit
          </Link>
        </div>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      <div id="mobile-menu" className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        {navLinks.map((link) => link.name === 'Services' ? (
          <div key="svc" className={`mobile-group ${mobileSvcOpen ? 'open' : ''}`}>
            <button type="button" className="mobile-link mobile-group-btn" aria-expanded={mobileSvcOpen} onClick={() => setMobileSvcOpen(!mobileSvcOpen)}>
              Services <FiChevronDown aria-hidden="true" />
            </button>
            <div className="mobile-sub">
              <div>
                <Link to="/services" className="mobile-sub-link mobile-sub-all" onClick={() => setMenuOpen(false)}>All services</Link>
                {GROUPS.map((g) => (
                  <React.Fragment key={g.name}>
                    <p className="mobile-sub-head">{g.name}</p>
                    {services.filter((x) => x.group === g.name).map((x) => (
                      <React.Fragment key={x.slug}>
                        <Link to={`/services/${x.slug}`} className="mobile-sub-link" onClick={() => setMenuOpen(false)}>{x.title}</Link>
                        {childrenOf(x.slug).map((c) => (
                          <Link key={c.slug} to={`/services/${c.slug}`} className="mobile-sub-link mobile-sub-kid" onClick={() => setMenuOpen(false)}>{c.title}</Link>
                        ))}
                      </React.Fragment>
                    ))}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        ) : link.name === 'Industries' ? (
          <div key="ind" className={`mobile-group ${mobileIndOpen ? 'open' : ''}`}>
            <button type="button" className="mobile-link mobile-group-btn" aria-expanded={mobileIndOpen} onClick={() => setMobileIndOpen(!mobileIndOpen)}>
              Industries <FiChevronDown aria-hidden="true" />
            </button>
            <div className="mobile-sub">
              <div>
                {focusIndustries.map((i) => (
                  <Link key={i.slug} to={`/industries/${i.slug}`} className="mobile-sub-link" onClick={() => setMenuOpen(false)}>{i.label}</Link>
                ))}
                <Link to="/industries" className="mobile-sub-link mobile-sub-all" onClick={() => setMenuOpen(false)}>All {INDUSTRY_COUNT} industries</Link>
              </div>
            </div>
          </div>
        ) : (
          <NavLink
            key={link.name}
            to={link.to}
            end={link.to === '/'}
            className="mobile-link"
            onClick={() => setMenuOpen(false)}
          >
            {link.name}
          </NavLink>
        ))}
        <Link to="/contact#audit" className="mobile-cta mobile-cta--audit" onClick={() => setMenuOpen(false)} data-cta="navbar_audit">
          Get Free Audit <FiArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
