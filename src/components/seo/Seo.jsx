import React from 'react';
import { Helmet } from 'react-helmet-async';
import CONTACT from '../../data/site/contact';
import { SITE, KEY_PATHS, readRouteMeta } from '../../data/site/routeMeta';
import { allServices as services } from '../../data/services/services';
import { citiesIndex } from '../../data/site/navIndex';

// Always the production domain without www (never *.vercel.app), so previews
// and mis-set env values can't leak into canonicals or OG URLs.
const SITE_URL = (() => {
  const url = String(process.env.REACT_APP_SITE_URL || SITE.defaultSiteUrl).trim().replace(/\/$/, '').replace(/^http:\/\//, 'https://').replace('://www.', '://');
  return /\.vercel\.app$/i.test(url) || !/^https:\/\//.test(url) ? SITE.defaultSiteUrl.replace(/\/$/, '') : url;
})();
const SITE_NAME = SITE.siteName;
const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`;
const LOGO = `${SITE_URL}/logo512.png`;
// Pan-India, plus every city we have a local page for (kept in sync with
// data/site/siteIndex.js so new city pages are picked up automatically).
const AREAS_SERVED = ['India', 'Delhi NCR', ...citiesIndex.map((c) => c.city)];

// JSON-LD with the "@" of any email address written as \u0040: still valid
// JSON (Google reads it as the normal address) but not a clear-text email in
// the page source.
const jsonLd = (item) => JSON.stringify(item).replace(/([A-Za-z0-9._%+-])@([A-Za-z0-9-]+\.)/g, '$1\\u0040$2');

// Route meta is loaded per section (see data/site/routeMeta.js) so it no longer
// sits in the main bundle. KEY_PATHS maps <Seo page="key"> to a path.
const NOT_FOUND = {
  title: 'Page Not Found | Orizova Digital',
  description: 'The page you requested could not be found. Explore Orizova Digital web development, SEO and digital marketing services.',
  path: '/',
  noindex: true,
};

const businessSchema = {
  '@context': 'https://schema.org',
  // Organization, not ProfessionalService/LocalBusiness: Google requires a street
  // address for LocalBusiness types and the business does not publish one.
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  alternateName: ['Orizova'],
  url: SITE_URL,
  logo: LOGO,
  image: LOGO,
  email: CONTACT.email,
  telephone: CONTACT.phoneTel,
  description:
    'Orizova Digital is a website development, digital marketing and AI video agency based in Noida, India, serving businesses across India and clients worldwide.',
  areaServed: [
    ...AREAS_SERVED.map((name) => ({ '@type': name === 'India' ? 'Country' : (name === 'Delhi NCR' ? 'Place' : 'City'), name })),
    { '@type': 'Place', name: 'Worldwide' },
  ],
  knowsAbout: [
    'Website Development', 'Web Design', 'Mobile App Development', 'Search Engine Optimization',
    'Local SEO', 'Digital Marketing', 'Performance Marketing', 'Meta Ads', 'Google Ads',
    'Social Media Marketing', 'Branding', 'E-commerce Development',
    'WhatsApp Business API', 'WhatsApp Automation', 'AI Video Production', 'AI UGC Ads', 'AI Avatar Videos', 'White-label Web Development',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: CONTACT.phoneTel,
    contactType: 'sales',
    areaServed: 'IN',
    availableLanguage: ['English', 'Hindi'],
  },
  knowsLanguage: ['en-IN', 'hi-IN'],
  // Explicit service list — helps search and AI engines map the brand to
  // every service it offers (entity understanding for GEO).
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Website development and digital marketing services',
    itemListElement: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.title, url: `${SITE_URL}/services/${s.slug}` },
    })),
  },
  sameAs: CONTACT.sameAs,
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
  inLanguage: 'en-IN',
  publisher: { '@id': `${SITE_URL}/#organization` },
};

const breadcrumbSchema = (crumbs) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', path: '/' }, ...crumbs].map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: c.name,
    item: `${SITE_URL}${c.path === '/' ? '/' : c.path}`,
  })),
});

/**
 * Per-page <head> tags. Resolve order: explicit props → route by `page` key →
 * route by `path`. Titles/descriptions live in data/site/seo.json so the build-time
 * prerender script (scripts/prerender.js) outputs the exact same tags as
 * static HTML for Google and social previews.
 */
const Seo = ({ page, path, title, description, schema = [], breadcrumbs, noindex, type = 'website', speakable = false, selfCanonical = false }) => {
  const lookupPath = page === 'notFound' ? null : (path || KEY_PATHS[page] || '/');
  const meta = readRouteMeta(lookupPath);
  const route = page === 'notFound' ? NOT_FOUND : { path: lookupPath, title: SITE_NAME, ...(meta || {}) };
  const resolvedPath = path || route.path || '/';
  const resolvedTitle = title || route.title;
  const resolvedDescription = description || route.description;
  const isNoindex = noindex ?? route.noindex;
  const image = route.image ? `${SITE_URL}${route.image}` : DEFAULT_IMAGE;
  const canonical = `${SITE_URL}${resolvedPath === '/' ? '/' : resolvedPath}`;

  const crumbs = breadcrumbs || (resolvedPath !== '/' ? [{ name: route.h1 || resolvedTitle, path: resolvedPath }] : []);

  // WebPage node with a modified date (freshness) and, where the page has a
  // quick answer, `speakable` pointing at it (voice assistants / AEO).
  const ownPageType = schema.some((s) => ['AboutPage', 'ContactPage', 'CollectionPage'].includes(s['@type']));
  const webPageSchema = ownPageType || isNoindex ? null : {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${canonical}#webpage`,
    url: canonical,
    name: resolvedTitle,
    description: resolvedDescription,
    inLanguage: 'en-IN',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
    primaryImageOfPage: { '@type': 'ImageObject', url: image },
    ...(route.lastmod ? { dateModified: route.lastmod } : {}),
    ...(speakable ? { speakable: { '@type': 'SpeakableSpecification', cssSelector: ['.qa-q', '.qa-a'] } } : {}),
  };

  const schemas = [
    businessSchema,
    websiteSchema,
    ...(webPageSchema ? [webPageSchema] : []),
    ...(crumbs.length ? [breadcrumbSchema(crumbs)] : []),
    ...schema,
  ];

  return (
    <Helmet>
      <html lang="en-IN" />
      <title>{resolvedTitle}</title>
      <meta name="description" content={resolvedDescription} />
      <meta
        name="robots"
        content={isNoindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1'}
      />
      {(!isNoindex || selfCanonical) && <link rel="canonical" href={canonical} />}
      <meta property="og:type" content={type} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={resolvedTitle} />
      <meta property="og:description" content={resolvedDescription} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={route.image ? `${route.h1} | ${SITE_NAME}` : `${SITE_NAME} — websites, SEO & digital marketing`} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonical} />
      <meta name="twitter:title" content={resolvedTitle} />
      <meta name="twitter:description" content={resolvedDescription} />
      <meta name="twitter:image" content={image} />
      {schemas.map((item, index) => (
        <script type="application/ld+json" key={`${item['@type']}-${index}`}>
          {jsonLd(item)}
        </script>
      ))}
    </Helmet>
  );
};

export { SITE_URL, SITE_NAME, AREAS_SERVED };
export default Seo;
