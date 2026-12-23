// All industries, grouped for /industries. Loaded only by the pages that list
// them (home, /industries, industry pages).
// group: used to organise /industries; featured: shown in the navbar,
// footer and home page (the rest are on /industries and inside pages).
export const industryGroups = [
  'Healthcare',
  'Property, design & home',
  'Food, hospitality & events',
  'Retail, e-commerce & manufacturing',
  'Education',
  'Beauty & wellness',
  'Finance, professional & tech',
];

export const industriesIndex = [
  { slug: 'clinics', group: 'Healthcare', featured: true, name: 'Doctors & Clinics', short: 'NMC-compliant websites, accurate Google Maps listings and factual announcement ads for clinics, small hospitals and diagnostic centres.' },
  { slug: 'dental-clinics', group: 'Healthcare', featured: true, name: 'Dental Clinics', short: 'Factual websites, accurate Google Maps listings, treatment information and announcement ads for dental clinics.' },
  { slug: 'skin-hair-clinics', group: 'Healthcare', name: 'Skin, Hair & Aesthetic Clinics', short: 'Honest treatment pages, educational content and factual announcement ads for dermatology, hair and aesthetic clinics.' },
  { slug: 'real-estate', group: 'Property, design & home', featured: true, name: 'Real Estate', short: 'Project landing pages, Meta lead ads, Google search and WhatsApp follow-up for builders, brokers and channel partners.' },
  { slug: 'architects', group: 'Property, design & home', featured: true, name: 'Interior Designers & Architects', short: 'Portfolio-led websites, Instagram and local SEO for architects, interior designers and design-build studios.' },
  { slug: 'home-services', group: 'Property, design & home', name: 'Home Services', short: 'Leads for packers and movers, AC and appliance repair, pest control, cleaning, modular kitchens and other home services.' },
  { slug: 'restaurants-cafes', group: 'Food, hospitality & events', featured: true, name: 'Restaurants & Cafes', short: 'Google Maps, reviews, Instagram reels and local ads for restaurants, cafes, bakeries and cloud kitchens.' },
  { slug: 'hotels-travel', group: 'Food, hospitality & events', name: 'Hotels, Homestays & Travel', short: 'Direct-booking websites, Google hotel visibility and campaigns for hotels, homestays, resorts, tour operators and travel agents.' },
  { slug: 'events-weddings', group: 'Food, hospitality & events', name: 'Wedding & Event Businesses', short: 'Websites, Instagram and enquiry campaigns for banquet halls, wedding planners, photographers, decorators and caterers.' },
  { slug: 'ecommerce-d2c', group: 'Retail, e-commerce & manufacturing', featured: true, name: 'D2C & E-commerce Brands', short: 'Fast Shopify stores, product page SEO, Meta catalogue ads and AI product reels for D2C fashion, beauty, food and lifestyle brands.' },
  { slug: 'retail-showrooms', group: 'Retail, e-commerce & manufacturing', name: 'Retailers, Showrooms & Dealers', short: 'Store-visit marketing for jewellers, furniture, electronics, fashion and auto showrooms, dealers and distributors.' },
  { slug: 'manufacturers-exporters', group: 'Retail, e-commerce & manufacturing', featured: true, name: 'Manufacturers & Exporters', short: 'Catalogue websites, product SEO and B2B lead generation for manufacturers, exporters, traders and industrial suppliers.' },
  { slug: 'education', group: 'Education', featured: true, name: 'Coaching Institutes & Schools', short: 'Admission-focused websites, demo-class campaigns and course SEO for coaching institutes, schools, skill academies and online courses.' },
  { slug: 'salons-beauty', group: 'Beauty & wellness', name: 'Salons & Beauty Studios', short: 'Bookings from Google Maps and Instagram for salons, nail studios, makeup artists, spas and beauty academies.' },
  { slug: 'fitness-wellness', group: 'Beauty & wellness', name: 'Gyms, Fitness & Wellness', short: 'Membership and trial-class marketing for gyms, yoga and fitness studios, dietitians and wellness coaches.' },
  { slug: 'finance-loan-agents', group: 'Finance, professional & tech', name: 'Finance & Loan Agents', short: 'Trust-first websites, compliant lead generation and WhatsApp follow-up for loan agents, DSAs, insurance and financial advisors.' },
  { slug: 'professional-services', group: 'Finance, professional & tech', name: 'CAs, Consultants & Professional Firms', short: 'Credible websites and expertise-led content for CA and tax firms, consultants, HR and compliance firms and law practices.' },
  { slug: 'immigration-consultants', group: 'Finance, professional & tech', name: 'Immigration & Study-Abroad Consultants', short: 'Policy-compliant ads, qualifying lead forms and trust-building websites for visa, immigration, study-abroad and IELTS/PTE businesses.' },
  { slug: 'startups-saas', group: 'Finance, professional & tech', name: 'Startups, SaaS & IT Companies', short: 'Positioning-led websites, product pages, SEO and demand generation for startups, SaaS products and IT service companies.' },
];

export const industryMeta = Object.fromEntries(industriesIndex.map((x) => [x.slug, x]));
