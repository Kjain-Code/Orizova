// Pre-filled WhatsApp messages that name the page's service, so the first
// reply can be specific. Small on purpose: FloatingButtons (main bundle) uses it.
import { waApiMessage } from './whatsappApi';

const NAMES = {
  '/services/meta-ads': 'Meta ads',
  '/services/ai-video-production': 'AI video',
  '/services/ai-ugc-ads': 'AI UGC video ads',
  '/services/ai-avatar-videos': 'AI avatar video',
  '/services/ai-video-ads-real-estate': 'real estate AI video ads',
  '/ai-video-samples': 'AI video samples',
  '/services/website-development': 'website development',
  '/services/clinic-website-development': 'clinic website',
  '/services/real-estate-website-development': 'real estate website',
  '/industries/clinics': 'clinic marketing',
  '/industries/dental-clinics': 'dental clinic marketing',
  '/industries/skin-hair-clinics': 'skin and hair clinic marketing',
  '/industries/real-estate': 'real estate marketing',
};
const CITY_NAMES = { 'meta-ads': 'Meta ads', 'ai-video-production': 'AI video', 'website-development': 'website development' };

export const cityFromSlug = (slug) => slug.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');

/** Message for an enquiry page, or null when the page has no own message. */
export const enquiryMessage = (rawPath) => {
  const path = String(rawPath || '').replace(/(.)\/$/, '$1');
  const waApi = waApiMessage(path);
  if (waApi) return waApi;
  let name = NAMES[path];
  let place = '';
  const m = path.match(/^\/locations\/([a-z-]+)\/([a-z-]+)$/);
  if (!name && m && CITY_NAMES[m[2]]) {
    name = CITY_NAMES[m[2]];
    place = ` for ${cityFromSlug(m[1])}`;
  }
  return name ? `Hi Orizova, I saw your ${name} page${place} on Google. My business is: ` : null;
};
