// The "free AI video idea & quote" offer used instead of the website audit on
// AI video pages (AI video services, /locations/*/ai-video-production, the AI
// video guides, /ai-video-samples and the global AI video pages).
export const AI_VIDEO_MESSAGE = 'Hi Orizova, I want a quote for an AI video';
// The only Orizova price shown on the site, and only for AI video ads in India.
export const AI_VIDEO_PRICE_FROM = 1299;
export const AI_VIDEO_PRICE_TEXT = 'AI video ads from ₹1,299 per ad';
export const AI_VIDEO_CTA = 'Get Free Idea & Quote';
export const AI_VIDEO_FORM_ID = 'ai-quote';
export const AI_VIDEO_SERVICES = ['ai-video-production', 'ai-avatar-videos', 'ai-ugc-ads', 'ai-video-ads-real-estate'];
export const AI_VIDEO_POSTS = ['ai-video-production-cost-india', 'ai-ugc-vs-human-ugc-cost-india'];

const AI_VIDEO_PATH = /^\/(services\/ai-(video-production|avatar-videos|ugc-ads|video-ads-real-estate)|locations\/[^/]+\/ai-video-production|blog\/(ai-video-production-cost-india|ai-ugc-vs-human-ugc-cost-india)|ai-video-samples|ai-video-ads-dubai-real-estate)\/?$/;
export const isAiVideoPath = (path) => AI_VIDEO_PATH.test(String(path || ''));
