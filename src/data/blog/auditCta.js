// Blog posts that show a call-out box in the middle of the article.
// Value: an industry slug (the box also links to that industry page), null
// (general Website & Google audit) or 'ai-video' (free AI video idea & quote
// instead of the website audit, with the AI video form at the end).
//
// TOP POSTS from Google Search Console (last 3 months, by clicks, Dec 2026):
// instagram-ideas-restaurants-cafes (15 clicks / 674 impr), meta-ads-cost-india
// (10 / 942), ai-video-production-cost-india (6 / 2,032). Re-check every few
// months in Search Console → Performance → Pages.
const auditCtaPosts = {
  // SEO phase 2 posts
  'ai-ugc-vs-human-ugc-cost-india': 'ai-video',
  'click-to-whatsapp-ads-india': null,
  'real-estate-lead-generation-india': 'real-estate',
  'instagram-ideas-for-clinics': 'clinics',
  // real top posts
  'instagram-ideas-restaurants-cafes': 'restaurants-cafes',
  'meta-ads-cost-india': null,
  'ai-video-production-cost-india': 'ai-video',
  // buyer-intent cost & how-to guides
  'website-development-cost-india': null,
  'seo-cost-india': null,
  'google-ads-cost-india': null,
  'social-media-marketing-cost-india': null,
  'website-cost-in-delhi-ncr': null,
  'google-business-profile-guide': null,
  'website-visitors-but-no-enquiries': null,
  // industry bridge posts (link readers to the matching industry page)
  'doctor-clinic-website-cost-india': 'clinics',
  'get-more-patients-clinic-online': 'clinics',
  'nmc-advertising-guidelines-doctors-clinics': 'clinics',
  'real-estate-leads-meta-ads': 'real-estate',
  'ai-video-ads-real-estate-india': 'real-estate',
  'architect-portfolio-website-tips': 'architects',
  'shopify-vs-woocommerce-vs-custom-website-india': 'ecommerce-d2c',
};

export default auditCtaPosts;
