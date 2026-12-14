// Answer-first summaries ("Quick answer" box) for AEO / GEO.
// Rules: lead with the direct answer, 40–80 words, name the brand and the
// place, facts only (no invented prices, numbers, clients or results).
// Rendered by components/content/QuickAnswer.jsx; also used for /llms.txt.
// Section: home, hubs & company pages.

const answers = {
  '/ai-video-samples': {
    q: 'Where can I see examples of Orizova’s AI video ads?',
    a: 'This page shows real AI video ads made by Orizova Digital, grouped by industry: real estate villa and plot ads from Hyderabad, AI presenter ads for services, and product and festive ads. Orizova’s AI video ads start from ₹1,299 per ad, in Hindi and English, with a fixed quote before work starts.',
  },
  '/global': {
    q: 'Does Orizova Digital work with clients outside India?',
    a: 'Yes. Orizova Digital, based in Noida, India, makes AI UGC video ads and AI avatar videos and builds websites and Shopify stores for brands and agencies in the US, UK, UAE, Australia and Canada. Work runs remotely over email, WhatsApp and Zoom with working-hour overlap; pricing is on request in USD.',
  },
  '/white-label-agency-partner': {
    q: 'What does a white-label agency partner do?',
    a: 'A white-label partner produces work that your agency sells under its own brand. Orizova Digital delivers white-label AI UGC ads, AI avatar videos, websites and Shopify development for agencies in the US, UK, UAE and Australia — under NDA, with no client contact and realistic turnaround times. Pricing is on request in USD.',
  },
  '/ai-video-ads-dubai-real-estate': {
    q: 'Can AI video ads be used for Dubai real estate?',
    a: 'AI video ads work for Dubai real estate when they are honest. Orizova Digital makes English AI presenter ads and clearly labelled AI property walkthroughs for brokers and developers in Dubai and the UAE, with space for the advertising permit details the broker provides. Drafts usually arrive in 3–5 working days; pricing is on request in USD.',
  },
  '/': {
    q: 'What is Orizova Digital?',
    a: 'Orizova Digital is a website development, digital marketing and AI video agency based in Noida, India, serving businesses across India and clients worldwide. It builds fast, mobile-first websites, online stores and apps, and grows businesses with SEO, local SEO, AI search optimization, Google Ads, Meta (Facebook & Instagram) Ads, social media, branding, video editing and AI video production — for businesses across India, from Delhi NCR, Lucknow and Chandigarh to Jaipur, Hyderabad, Pune, Bengaluru and Mumbai.',
  },
  '/services': {
    q: 'What services does Orizova Digital offer?',
    a: 'Orizova Digital offers three groups of services: build (website development, e-commerce stores, mobile apps), grow (SEO, local SEO, AI search optimization for ChatGPT and Google AI Overviews, Google Ads, Meta Ads, social media marketing, digital marketing) and create (branding, logo design, video editing and AI video production — AI UGC ads, product videos and avatar videos). Each service is planned around enquiries and sales, with tracking set up so results can be measured.',
  },
  '/industries': {
    q: 'Which industries does Orizova Digital work with?',
    a: 'Orizova Digital works with 19 industries: clinics, dental and skin clinics; real estate, architects and home services; restaurants, hotels and wedding businesses; D2C brands, retailers and manufacturers; schools and coaching; salons and gyms; and finance, professional, immigration and tech companies. Each gets a plan built around how its customers search and decide.',
  },
  '/blog': {
    q: 'What does the Orizova Digital blog cover?',
    a: 'The Orizova Digital blog publishes practical, plain-language guides for business owners in India on website cost, getting a website made, choosing a developer and an e-commerce platform, how long SEO takes and what it costs, Google Ads and Meta Ads budgets, social media costs, WhatsApp marketing, B2B leads for manufacturers, AI video ads and their cost, Google Business Profile, local SEO, Meta Ads vs Google Ads, and marketing for clinics, real estate, restaurants, architects and loan agents.',
  },
  '/faq': {
    q: 'What do businesses usually ask Orizova Digital?',
    a: 'Most questions are about website cost and timelines, how long SEO takes, ad budgets, ownership and process. In short: quotes are fixed and written after understanding your scope, SEO builds over months while ads can bring enquiries within days, no honest agency guarantees rankings, and your domain, website and ad accounts stay in your name.',
  },
  '/about': {
    q: 'Who is Orizova Digital?',
    a: 'Orizova Digital is a full-service digital agency in Delhi NCR that builds websites and apps and runs SEO, Google Ads, Meta Ads, social media and video for local and growing businesses. It works on fixed written quotes, keeps domains and ad accounts in the client’s name, and does not use fake reviews, spam links or ranking guarantees.',
  },
  '/contact': {
    q: 'How do I contact Orizova Digital?',
    a: 'You can contact Orizova Digital on WhatsApp or phone at +91 70608 24503, by email (address on this page), or through the contact form on this page. Share your business, city and goal, and the team replies with a clear plan and a fixed quote. Consultations are free.',
  },
  '/portfolio': {
    q: 'What websites has Orizova Digital built?',
    a: 'Orizova Digital’s website portfolio includes its own agency website (a pre-rendered React site with top Google PageSpeed scores), Morphic Spaces (a spatial design studio in the Chandigarh Tricity), WIPO Group (a fractional real-estate investment portal), Ganesh Creation (a wedding and fashion photography studio) and FPS Subtitle (a subtitling and localisation studio). Each case study explains the brief, the approach and what was built.',
  },
  '/creative-work': {
    q: 'What kind of videos does Orizova Digital make?',
    a: 'Orizova Digital edits Instagram reels, short-form ad creatives, brand films and kinetic-typography videos for businesses such as a shopping mall, a diagnostic lab, doctors, paint dealers, car brands and gift-hamper sellers — mostly from footage shot on a phone or camera by the client — and also produces AI videos: AI UGC-style ads, AI product videos and AI avatar videos.',
  },
  '/case-studies': {
    q: 'What results has Orizova Digital delivered for clients?',
    a: 'Orizova Digital publishes real campaign numbers on its case studies page. For a villa plot project in Hyderabad, its Click-to-WhatsApp ads on Facebook and Instagram brought 39 WhatsApp enquiries from interested plot buyers in 6 days (18–23 Nov 2026), at about ₹67 per enquiry on ₹2,627 of total ad spend. For SEO, Orizova Digital’s own website grew to 4,030 Google search impressions and 90 clicks over three months (to 22 Nov 2026), according to Google Search Console.',
  },
};

export default answers;
