// The only site lists that ship in the main bundle (navbar, footer, schema),
// so keep this file small. Longer lists live in their own files next to it.

// The 5 focus industries (Noida / Delhi NCR landing pages). Order = display order
// in the home "Who we help" strip, the /industries hub, the navbar and footer.
export const focusIndustries = [
  { slug: 'clinics', label: 'Doctors & Clinics', line: 'Factual, NMC-compliant information patients can find' },
  { slug: 'real-estate', label: 'Real Estate', line: 'Site-visit leads for builders, brokers and channel partners' },
  { slug: 'education', label: 'Coaching & Education', line: 'Demo-class bookings and admission enquiries' },
  { slug: 'architects', label: 'Interior Designers & Architects', line: 'Portfolio websites and qualified project leads' },
  { slug: 'ecommerce-d2c', label: 'D2C & E-commerce', line: 'Fast Shopify stores and profitable Meta ads' },
];
export const isFocusIndustry = (slug) => focusIndustries.some((f) => f.slug === slug);

// Shown in the navbar ("All 19 industries"). Checked against industriesIndex
// by siteIndex.test.js, so the full list need not be downloaded for a count.
export const INDUSTRY_COUNT = 19;

export const cityZones = ['Delhi NCR', 'Uttar Pradesh', 'Punjab, Haryana & Chandigarh Tricity', 'Rajasthan & Uttarakhand', 'South & West India', 'East & Central India'];

export const citiesIndex = [
  { slug: 'delhi', city: 'Delhi', region: 'Delhi', zone: 'Delhi NCR' },
  { slug: 'noida', city: 'Noida', region: 'Uttar Pradesh', zone: 'Delhi NCR' },
  { slug: 'greater-noida', city: 'Greater Noida', region: 'Gautam Buddh Nagar, Uttar Pradesh', zone: 'Delhi NCR' },
  { slug: 'ghaziabad', city: 'Ghaziabad', region: 'Uttar Pradesh', zone: 'Delhi NCR' },
  { slug: 'indirapuram', city: 'Indirapuram', region: 'Ghaziabad, Uttar Pradesh', zone: 'Delhi NCR' },
  { slug: 'gurugram', city: 'Gurugram', region: 'Haryana (Delhi NCR)', zone: 'Delhi NCR' },
  { slug: 'faridabad', city: 'Faridabad', region: 'Haryana (Delhi NCR)', zone: 'Delhi NCR' },
  { slug: 'lucknow', city: 'Lucknow', region: 'Uttar Pradesh', zone: 'Uttar Pradesh' },
  { slug: 'meerut', city: 'Meerut', region: 'Uttar Pradesh', zone: 'Uttar Pradesh' },
  { slug: 'agra', city: 'Agra', region: 'Uttar Pradesh', zone: 'Uttar Pradesh' },
  { slug: 'kanpur', city: 'Kanpur', region: 'Uttar Pradesh', zone: 'Uttar Pradesh' },
  { slug: 'varanasi', city: 'Varanasi', region: 'Varanasi (Banaras), Uttar Pradesh', zone: 'Uttar Pradesh' },
  { slug: 'chandigarh', city: 'Chandigarh', region: 'Chandigarh (Tricity)', zone: 'Punjab, Haryana & Chandigarh Tricity' },
  { slug: 'mohali', city: 'Mohali', region: 'SAS Nagar, Punjab (Chandigarh Tricity)', zone: 'Punjab, Haryana & Chandigarh Tricity' },
  { slug: 'panchkula', city: 'Panchkula', region: 'Haryana (Chandigarh Tricity)', zone: 'Punjab, Haryana & Chandigarh Tricity' },
  { slug: 'ludhiana', city: 'Ludhiana', region: 'Punjab', zone: 'Punjab, Haryana & Chandigarh Tricity' },
  { slug: 'jaipur', city: 'Jaipur', region: 'Rajasthan', zone: 'Rajasthan & Uttarakhand' },
  { slug: 'dehradun', city: 'Dehradun', region: 'Uttarakhand', zone: 'Rajasthan & Uttarakhand' },
  { slug: 'hyderabad', city: 'Hyderabad', region: 'Telangana', zone: 'South & West India' },
  { slug: 'bengaluru', city: 'Bengaluru', region: 'Karnataka', zone: 'South & West India' },
  { slug: 'chennai', city: 'Chennai', region: 'Tamil Nadu', zone: 'South & West India' },
  { slug: 'pune', city: 'Pune', region: 'Maharashtra', zone: 'South & West India' },
  { slug: 'mumbai', city: 'Mumbai', region: 'Maharashtra', zone: 'South & West India' },
  { slug: 'ahmedabad', city: 'Ahmedabad', region: 'Gujarat', zone: 'South & West India' },
  { slug: 'surat', city: 'Surat', region: 'Gujarat', zone: 'South & West India' },
  { slug: 'coimbatore', city: 'Coimbatore', region: 'Tamil Nadu', zone: 'South & West India' },
  { slug: 'kochi', city: 'Kochi', region: 'Kerala', zone: 'South & West India' },
  { slug: 'kolkata', city: 'Kolkata', region: 'West Bengal', zone: 'East & Central India' },
  { slug: 'indore', city: 'Indore', region: 'Madhya Pradesh', zone: 'East & Central India' },
];
