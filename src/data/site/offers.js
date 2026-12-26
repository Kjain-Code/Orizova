// What each enquiry page shows first: one line (who it is for + what they
// get), real matching work and three short steps.
// Rules: only real work and the verified case study. The ONLY Orizova price
// that may be shown is AI_VIDEO_PRICE_TEXT, and only on AI video ad pages.
import { AI_VIDEO_PRICE_TEXT } from './aiVideo';
import { enquiryMessage, cityFromSlug } from './waMessages';

const CASE = { kind: 'case', slug: 'real-estate-villa-plots-hyderabad' };

const ADS_STEPS = [
  ['Message us', 'Tell us what you sell, your area and your monthly ad budget.'],
  ['Approve the plan', 'You get the audience, ad ideas and a fixed, written quote.'],
  ['Get enquiries', 'Ads run in your own account. We check lead quality and improve them.'],
];
const VIDEO_STEPS = [
  ['Message us', 'Send your business name and product. We reply with a free video idea.'],
  ['Approve the script', 'You check the script, presenter and fixed quote before we start.'],
  ['Get your ad', 'You receive the edited video with captions, ready to post or run.'],
];
const WEB_STEPS = [
  ['Message us', 'Tell us what your business does and share any website you have now.'],
  ['Approve plan and design', 'You see the page plan, design and fixed quote before we build.'],
  ['Go live', 'We launch the site and hand over the domain, files and logins to you.'],
];
const CLINIC_STEPS = [
  ['Message us', 'Share your clinic name, area and current website or Google listing.'],
  ['Get a free audit', 'We show what patients cannot find today and what to fix first.'],
  ['Approve and launch', 'You check every medical fact before anything goes live.'],
];

const HEALTH_VIDEOS = { kind: 'videos', ids: [5, 2], h2: 'Healthcare videos we have made', text: 'A doctor explainer and a diagnostic lab video from our portfolio. Tap to play.' };

const OFFERS = {
  '/services/meta-ads': {
    line: 'For local businesses, builders, institutes and shops: Facebook and Instagram ads that bring enquiries on WhatsApp.',
    proof: { ...CASE, h2: 'A real Meta ads campaign we ran' },
    steps: ADS_STEPS,
  },
  '/services/ai-video-production': {
    line: 'For brands and local businesses: ready-to-run AI video ads in Hindi or English, without a shoot.',
    price: true,
    proof: { kind: 'videos', ids: [13, 22, 11, 15], h2: 'AI video ads we have made', text: 'Real estate, presenter and product ads. Tap to play.' },
    steps: VIDEO_STEPS,
  },
  '/services/ai-ugc-ads': {
    line: 'For online brands and local businesses: “person talking to camera” video ads in Hindi or English, without hiring a creator.',
    price: true,
    proof: { kind: 'videos', ids: [22, 23, 13, 12], h2: 'AI UGC ads we have produced', text: 'Presenter reels for our own brand and property ads for Hyderabad projects. Tap to play. More on our [AI video samples](/ai-video-samples) page.' },
    steps: VIDEO_STEPS,
  },
  '/services/ai-avatar-videos': {
    line: 'For businesses that explain a service: an AI presenter who speaks your script in Hindi or English.',
    price: true,
    proof: { kind: 'videos', ids: [14, 18, 19], h2: 'AI presenter videos we have made', text: 'Made for our own brand, Orizova Digital. Tap to play.' },
    steps: VIDEO_STEPS,
  },
  '/services/ai-video-ads-real-estate': {
    line: 'For builders, plot sellers and brokers: AI video ads for your project in Hindi or English, without a site shoot.',
    price: true,
    proof: { kind: 'videos', ids: [13, 15, 12], h2: 'AI real estate ads we have made', text: 'Real ads for villa and plot projects in and around Hyderabad. The walkthrough is an AI visualisation. More on our [AI video samples](/ai-video-samples) page.' },
    steps: VIDEO_STEPS,
  },
  '/ai-video-samples': {
    line: 'For any business that needs video ads: watch real AI ads we made, then ask for one like them.',
    price: true,
    steps: VIDEO_STEPS,
  },
  '/services/website-development': {
    line: 'For businesses that want more enquiries: a fast, mobile-first website that you fully own.',
    proof: { kind: 'sites', slugs: ['morphic-spaces', 'ganesh-creation', 'fps-subtitle'], h2: 'Live websites we have built' },
    steps: WEB_STEPS,
  },
  '/services/clinic-website-development': {
    line: 'For doctors, clinics, dentists and labs: a website where patients find your services and timings and ask for an appointment.',
    proof: { kind: 'sites', slugs: ['morphic-spaces', 'fps-subtitle', 'orizova-digital'], h2: 'Websites we have built', text: 'These are for other kinds of business. Clinic pages get the same speed and care, plus the medical advertising checks explained below.' },
    steps: CLINIC_STEPS,
  },
  '/services/real-estate-website-development': {
    line: 'For builders, developers and brokers: project websites that send every buyer enquiry to your WhatsApp.',
    proof: { kind: 'sites', slugs: ['wipo-group', 'morphic-spaces'], h2: 'Property and architecture websites we have built' },
    steps: WEB_STEPS,
  },
  '/industries/clinics': {
    line: 'For doctors, clinics and diagnostic centres: a clear website and Google listing, so nearby patients can find and contact you.',
    proof: HEALTH_VIDEOS,
    steps: CLINIC_STEPS,
  },
  '/industries/dental-clinics': {
    line: 'For dentists and dental clinics: a clear website and Google listing, so nearby patients can find and contact you.',
    proof: HEALTH_VIDEOS,
    steps: CLINIC_STEPS,
  },
  '/industries/skin-hair-clinics': {
    line: 'For skin, hair and aesthetic clinics: honest treatment pages and an accurate Google listing that patients can trust.',
    proof: HEALTH_VIDEOS,
    steps: CLINIC_STEPS,
  },
  '/industries/real-estate': {
    line: 'For builders, developers and brokers: ads, project pages and follow-up that bring buyer enquiries on WhatsApp.',
    proof: { ...CASE, h2: 'A real property campaign we ran' },
    steps: ADS_STEPS,
  },
};

// City pages: a line written for the city where we have one.
const CITY_LINES = {
  'chandigarh/meta-ads': 'For Tricity consultants, builders, boutiques and restaurants: Facebook and Instagram ads that bring serious enquiries on WhatsApp.',
  'jaipur/meta-ads': 'For Jaipur jewellers, handicraft brands, hotels and coaching institutes: Facebook and Instagram ads that bring orders and enquiries.',
  'hyderabad/meta-ads': 'For Hyderabad builders, restaurants, institutes and startups: ads in English, Telugu and Hindi that bring enquiries on WhatsApp.',
  'hyderabad/ai-video-production': 'For Hyderabad builders, startups, restaurants and shops: AI video ads in English, Telugu or Hindi, without a shoot.',
  'delhi/ai-video-production': 'For Delhi brands, traders and coaching institutes: AI video ads in Hindi or English, without a shoot.',
};

const cityOffer = (city, service) => {
  const name = cityFromSlug(city);
  const own = CITY_LINES[`${city}/${service}`];
  if (service === 'meta-ads') {
    return {
      line: own || `For ${name} businesses: Facebook and Instagram ads that bring enquiries on WhatsApp.`,
      proof: { ...CASE, h2: city === 'hyderabad' ? 'Our Meta ads campaign for a Hyderabad project' : 'A real Meta ads campaign we ran' },
      steps: ADS_STEPS,
    };
  }
  if (service === 'ai-video-production') {
    return {
      line: own || `For ${name} businesses: ready-to-run AI video ads in Hindi or English, without a shoot.`,
      price: true,
      proof: city === 'hyderabad'
        ? { kind: 'videos', ids: [13, 15, 12], h2: 'AI ads we made for Hyderabad projects', text: 'Villa and plot projects in and around Hyderabad. Tap to play.' }
        : { kind: 'videos', ids: [22, 13, 11], h2: 'AI video ads we have made', text: 'Presenter, real estate and product ads. Tap to play.' },
      steps: VIDEO_STEPS,
    };
  }
  // City website pages already carry their own local work and process sections.
  if (service === 'website-development') return { line: `For ${name} businesses that want more enquiries: a fast, mobile-first website that you fully own.` };
  return null;
};

/** Offer for a page path, or null for pages without one. */
export const offerFor = (path) => {
  const m = path.match(/^\/locations\/([a-z-]+)\/([a-z-]+)$/);
  const offer = m ? cityOffer(m[1], m[2]) : OFFERS[path];
  if (!offer) return null;
  return { ...offer, message: enquiryMessage(path), priceText: offer.price ? AI_VIDEO_PRICE_TEXT : null };
};

export const offerVideoIds = (offer) => (offer && offer.proof && offer.proof.ids) || [];
