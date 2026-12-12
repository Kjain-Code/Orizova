// Blog posts that show a "Get Free Audit" box in the middle of the article.
// TOP 10: chosen as the posts most likely to get the most search traffic
// (cost guides and buyer guides). Swap in your real top 10 from Google
// Search Console → Performance → Pages, sorted by clicks.
// The value is the focus industry page the box also links to (or null).
const auditCtaPosts = {
  // top 10
  'website-development-cost-india': null,
  'doctor-clinic-website-cost-india': 'clinics',
  'meta-ads-cost-india': null,
  'seo-cost-india': null,
  'google-ads-cost-india': null,
  'social-media-marketing-cost-india': null,
  'website-cost-in-delhi-ncr': null,
  'google-business-profile-guide': null,
  'website-visitors-but-no-enquiries': null,
  'get-more-patients-clinic-online': 'clinics',
  // industry bridge: NMC guide → clinics page
  'nmc-advertising-guidelines-doctors-clinics': 'clinics',
  // industry bridge posts (link readers to the matching industry page)
  'real-estate-leads-meta-ads': 'real-estate',
  'ai-video-ads-real-estate-india': 'real-estate',
  'architect-portfolio-website-tips': 'architects',
  'shopify-vs-woocommerce-vs-custom-website-india': 'ecommerce-d2c',
};

export default auditCtaPosts;
