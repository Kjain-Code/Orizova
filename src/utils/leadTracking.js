/* Lead tracking — one place that reports every enquiry action.
 *
 * Most enquiries start with a tap on a WhatsApp or phone link, not the form,
 * so those clicks are the most important thing to measure. Instead of adding
 * an onClick to each of the ~300 WhatsApp / call links on the site, a single
 * click listener on the document recognises them.
 *
 * Events sent (only to tools that are already loaded — nothing new is added):
 *   Google Analytics 4 (G-QJN8FE59CY, Google tag written by scripts/prerender.js):
 *     whatsapp_click · phone_click · email_click · generate_lead (form)
 *     with parameters link_location (navbar, footer, floating, hero, …) and
 *     page_type (service, city, blog, …). Mark them as Key events in GA4.
 *   (If REACT_APP_GTM_ID is set instead, the same events go to dataLayer as
 *   custom events for Tag Manager.)
 *   Meta Pixel: "Contact" for WhatsApp / phone / email, "Lead" for the form.
 *
 * No personal data is sent: only which button was used and on which page.
 */

const PAGE_TYPES = [
  [/^\/$/, 'home'],
  [/^\/services\/?$/, 'services_hub'],
  [/^\/services\//, 'service'],
  [/^\/locations\/?$/, 'locations_hub'],
  [/^\/locations\/[^/]+\/[^/]+/, 'city_service'],
  [/^\/locations\//, 'city'],
  [/^\/industries\/?$/, 'industries_hub'],
  [/^\/industries\//, 'industry'],
  [/^\/blog\/?$/, 'blog_hub'],
  [/^\/blog\//, 'blog_post'],
  [/^\/(portfolio|case-studies|creative-work)/, 'work'],
  [/^\/contact/, 'contact'],
  [/^\/lp\//, 'ads_landing'],
];

export const pageType = (path = window.location.pathname) => {
  const hit = PAGE_TYPES.find(([re]) => re.test(path));
  return hit ? hit[1] : 'other';
};

/** Where on the page the link sits: an explicit data-cta="…" wins, otherwise
 *  the surrounding landmark or section. */
const linkLocation = (el) => {
  const tagged = el.closest('[data-cta]');
  if (tagged) return tagged.getAttribute('data-cta');
  if (el.closest('.float-greet')) return 'floating_greeting';
  if (el.closest('.float-btn')) return 'floating_button';
  if (el.closest('header, nav')) return 'navbar';
  if (el.closest('footer')) return 'footer';
  if (el.closest('form')) return 'form';
  const section = el.closest('section[id], section[class], div[id]');
  if (section) return (section.id || String(section.className).split(' ')[0] || 'content').slice(0, 40);
  return 'content';
};

const send = (gaEvent, pixelEvent, params) => {
  try {
    // Google Tag Manager (scripts/prerender.js sets window.__ORZ_GTM__): push a
    // dataLayer event — in GTM, a "Custom Event" trigger with the same name
    // (whatsapp_click, phone_click, email_click, generate_lead) fires the GA4
    // event tag. Without GTM, fall back to a direct gtag.js call.
    if (window.__ORZ_GTM__) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: gaEvent, ...params });
    } else if (typeof window.gtag === 'function') {
      window.gtag('event', gaEvent, params);
    }
    if (typeof window.fbq === 'function') window.fbq('track', pixelEvent, { content_name: params.method, content_category: params.page_type });
  } catch (e) { /* tracking must never break the page */ }
};

const channelOf = (href) => {
  if (/^https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\//i.test(href)) return 'whatsapp';
  if (/^tel:/i.test(href)) return 'phone';
  if (/^mailto:/i.test(href)) return 'email';
  return null;
};

/** A form enquiry was delivered (contact form or audit form). Called only
 *  after a confirmed successful send — never on failure. */
export const trackFormLead = (form = {}, method = 'contact_form') => {
  send('generate_lead', 'Lead', {
    method,
    form_service: form.service || form.industry || 'not_selected',
    form_budget: form.budget || 'not_selected',
    page_type: pageType(),
    page_path: window.location.pathname,
  });
};

let installed = false;
/** Call once on the client. */
export const installLeadTracking = () => {
  if (installed || typeof document === 'undefined') return;
  installed = true;
  document.addEventListener('click', (e) => {
    const a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    const channel = channelOf(a.getAttribute('href') || '');
    if (!channel) return;
    send(`${channel}_click`, 'Contact', {
      method: channel,
      link_location: linkLocation(a),
      page_type: pageType(),
      page_path: window.location.pathname,
    });
  }, { capture: true, passive: true });
};
