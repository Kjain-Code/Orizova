// Single source of truth for contact details used across the site
// (navbar, footer, contact page, floating buttons, WhatsApp links).

const CONTACT = {
  phoneDisplay: '+91 70608 24503',
  phoneTel: '+917060824503',
  whatsappNumber: '917060824503',
  whatsappMessage: 'Hi Orizova, I want a free audit for my business',
  email: 'orizovadigital@gmail.com',
  instagramUrl: 'https://www.instagram.com/orizova.digital/',
  linkedinUrl: 'https://www.linkedin.com/company/orizova',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61594433301407',
  // Paste the profile links here once the accounts exist — the footer icons
  // and the schema "sameAs" list pick them up automatically.
  xUrl: null, // e.g. 'https://x.com/orizovadigital'
  youtubeUrl: null, // e.g. 'https://www.youtube.com/@orizovadigital'
  location: 'Noida, Uttar Pradesh (Delhi NCR) — serving businesses across India',
  // Public address. Only the locality is shown for now.
  // [ADD full street address + PIN here ONLY if it is public and matches your Google Business Profile]
  address: { streetAddress: null, addressLocality: 'Noida', addressRegion: 'Uttar Pradesh', postalCode: null, addressCountry: 'IN' },
  // [ADD Google Business Profile link when ready — then also add it to sameAs below]
  googleBusinessUrl: null,
  // {{TODO: confirm business hours}} — shown on the contact page only when set.
  hours: null, // e.g. 'Mon–Sat, 10:00 am – 7:00 pm'
  // Every official profile URL goes here (used for schema "sameAs").
  // {{TODO: add GoodFirms, YouTube and Google Business Profile URLs once live}}
  sameAs: [
    'https://www.instagram.com/orizova.digital/',
    'https://www.linkedin.com/company/orizova',
    'https://www.facebook.com/profile.php?id=61594433301407',
    'https://clutch.co/profile/orizova-digital',
    'https://themanifest.com/company/orizova-digital',
  ],
};
CONTACT.sameAs = [...CONTACT.sameAs, CONTACT.xUrl, CONTACT.youtubeUrl].filter(Boolean);

/** WhatsApp link with a pre-written message (used for service-, city- and
 *  goal-specific "talk to us" buttons so the chat starts with context). */
export const waLink = (message) => `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message || CONTACT.whatsappMessage)}`;

/** Default "free audit" WhatsApp message (sticky button, Get Free Audit CTAs). */
export const AUDIT_MESSAGE = CONTACT.whatsappMessage;

export const whatsappLink = `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(CONTACT.whatsappMessage)}`;

export default CONTACT;
