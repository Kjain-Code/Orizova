// The "free AI video idea & quote" offer used instead of the website audit on
// AI video pages (/services/ai-video-production, /services/ai-avatar-videos,
// /locations/*/ai-video-production and the AI video cost guide).
export const AI_VIDEO_MESSAGE = 'Hi Orizova, I want a quote for an AI video';
export const AI_VIDEO_CTA = 'Get Free Idea & Quote';
export const AI_VIDEO_FORM_ID = 'ai-quote';
export const AI_VIDEO_SERVICES = ['ai-video-production', 'ai-avatar-videos'];
export const AI_VIDEO_POSTS = ['ai-video-production-cost-india'];

const AI_VIDEO_PATH = /^\/(services\/ai-(video-production|avatar-videos)|locations\/[^/]+\/ai-video-production|blog\/ai-video-production-cost-india)\/?$/;
export const isAiVideoPath = (path) => AI_VIDEO_PATH.test(String(path || ''));
