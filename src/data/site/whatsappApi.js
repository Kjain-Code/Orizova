// The "custom quote" enquiry used on the WhatsApp Business API pages instead
// of the website audit. Small on purpose: FloatingButtons (main bundle) uses it.
export const WA_API_CTA = 'Get a Custom Quote';
export const WA_API_FORM_ID = 'quote';
export const WA_API_PATH = '/services/whatsapp-business-api';
export const WA_SHOP_PATH = '/services/whatsapp-shopify-automation';
export const WA_LP_PATH = '/lp/whatsapp-api';
export const WA_API_SERVICES = ['whatsapp-business-api', 'whatsapp-shopify-automation'];

// Blog posts that lead to one of the two service pages (and its enquiry form).
export const WA_API_POSTS = {
  'whatsapp-automation-for-business-india': WA_API_PATH,
  'reduce-cod-rto-whatsapp-confirmation': WA_SHOP_PATH,
  'whatsapp-abandoned-cart-recovery-shopify': WA_SHOP_PATH,
  'whatsapp-business-api-pricing-india': WA_API_PATH,
  'whatsapp-business-app-vs-api': WA_API_PATH,
  'whatsapp-business-api-setup-documents': WA_API_PATH,
  'how-to-choose-whatsapp-api-provider-india': WA_API_PATH,
};

const MESSAGES = {
  [WA_API_PATH]: 'Hi Orizova, I am on your WhatsApp Business API page and want a custom quote. My business is: ',
  [WA_SHOP_PATH]: 'Hi Orizova, I am on your WhatsApp for Shopify & WooCommerce page and want a custom quote. My store is: ',
  [WA_LP_PATH]: 'Hi Orizova, I saw your WhatsApp API ad and want a custom quote. My business is: ',
  'whatsapp-automation-for-business-india': 'Hi Orizova, I read your WhatsApp automation guide and want a custom quote. My business is: ',
  'reduce-cod-rto-whatsapp-confirmation': 'Hi Orizova, I read your guide on COD confirmation and want a custom quote. My store is: ',
  'whatsapp-abandoned-cart-recovery-shopify': 'Hi Orizova, I read your guide on WhatsApp cart recovery and want a custom quote. My store is: ',
  'whatsapp-business-api-pricing-india': 'Hi Orizova, I read your WhatsApp API pricing guide and want a custom quote. My business is: ',
  'whatsapp-business-app-vs-api': 'Hi Orizova, I read your guide on the WhatsApp Business app and API and have a question. My business is: ',
  'whatsapp-business-api-setup-documents': 'Hi Orizova, I read your WhatsApp API setup guide and want help with setup. My business is: ',
  'how-to-choose-whatsapp-api-provider-india': 'Hi Orizova, I read your guide on choosing a WhatsApp API provider and have a question. My business is: ',
};

/** Pre-filled chat message for a WhatsApp API page or guide, or null. */
export const waApiMessage = (rawPath) => {
  const path = String(rawPath || '').replace(/(.)\/$/, '$1');
  return MESSAGES[path] || MESSAGES[path.replace(/^\/blog\//, '')] || null;
};
export const isWaApiPath = (path) => !!waApiMessage(path);

// Meta's list prices for messages to Indian numbers, copied from the INR rate
// card linked on META_PRICING_URL. Checked 29 Dec 2026: the 1 Oct 2026 card and
// the 1 Jan 2027 card show the same India rates. Meta can change them each
// quarter: update here, on the pages that use them and in posts-f.js together.
export const META_RATES = { marketing: 0.8631, utility: 0.115, authentication: 0.115, service: 0.115 };
export const META_PRICING_URL = 'https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing';
/** Service replies Meta does not charge for, per number and month (since 1 Oct 2026). */
export const FREE_SERVICE = 1000;
