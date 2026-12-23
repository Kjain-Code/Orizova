// Social media management × city pages: /locations/<city>/social-media-marketing
// (added 24 Nov 2026). Each city gets its own intro, local business examples,
// local notes and FAQs — never a copy with the city name swapped. Prices come
// only from data/services/socialPricing.js. Pushed into cityServices
// (cityServices.js); answers merged in locations/answers.js; routes in
// data/site/seo.json.

import locations from './locations';

const SERVICE = 'social-media-marketing';

// Localities each city hub already lists (data/locations) — used so every
// city page names the areas it covers instead of repeating generic copy.
const AREAS = Object.fromEntries(locations.map((l) => [l.slug, l.areas || []]));

// Only the price question is repeated on every city page; ownership and
// "do you buy followers" are answered once on /services/social-media-marketing.
const SHARED_FAQ = [
  ['How much does social media management cost?', 'It depends on how many reels, posts and stories you need each month. We have three plans: Brand Presence (4 reels, 4 posts, 8 stories), Brand Accelerator (8 reels, 8 posts, 12–16 stories, community management) and Brand Domination (12 reels, 12 posts, 20–24 stories, advanced strategy). Message us for a fixed quote; paid ads are separate.'],
];


const page = (city, name, d) => ({
  city,
  service: SERVICE,
  label: `Social media marketing agency in ${name}`,
  banner: d.banner,
  intro: { h2: d.h2, paras: d.intro },
  blocks: [
    { type: 'cards', tag: `Popular in ${name}`, h2: `Social media we manage for ${name} businesses`, items: d.cards },
    { type: 'prose', tag: `${name} specifics`, h2: `What works on Instagram in ${name}`, bullets: d.local },
    { type: 'examples', tag: 'Post ideas', h2: `Instagram ideas for ${name} businesses`, groups: d.ideas },
    { type: 'pricing', compact: true, tag: 'Plans', h2: `Social media management packages in ${name}`, context: `social media management in ${name}` },
    ...(AREAS[city] && AREAS[city].length ? [{
      type: 'prose',
      tag: `Areas in ${name}`,
      h2: `Where in ${name} we manage social media`,
      bullets: AREAS[city].map((a) => `**${a}**`),
      after: [`Content is planned around the customers in your part of ${name}.`],
    }] : []),
    {
      type: 'links',
      h2: `More for ${name} businesses`,
      links: [
        { to: '/services/instagram-management', label: 'Instagram management' },
        { to: '/services/facebook-page-management', label: 'Facebook page management' },
        { to: '/services/linkedin-management', label: 'LinkedIn management' },
        { to: `/locations/${city}/meta-ads`, label: `Meta ads in ${name}` },
        { to: `/locations/${city}`, label: `Digital marketing in ${name}` },
        { to: '/blog/social-media-marketing-cost-india', label: 'Social media management cost in India' },
        { to: '/creative-work', label: 'Our reels & videos' },
      ],
    },
    { type: 'faq', faqs: [...d.faqs, ...SHARED_FAQ] },
  ],
});

const pages = [
  page('delhi', 'Delhi', {
    banner: 'Social media management in Delhi for restaurants, boutiques, clinics, coaching institutes and professional firms — reels, posts, stories and replies handled every week.',
    h2: 'Delhi customers check Instagram before they visit',
    intro: [
      'From cafés in Hauz Khas and Connaught Place to boutiques in Lajpat Nagar, clinics in South Delhi and coaching centres in Mukherjee Nagar and Laxmi Nagar, Delhi customers look up a business on Instagram before they visit, book or call. Competition is intense, so a page that posts rarely is easily ignored.',
      'Our [social media management](/services/social-media-marketing) keeps your Delhi page active every week — reels that show your place and people, offers and reviews in stories, sharp captions with area tags, and quick replies to DMs.',
    ],
    cards: [
      { title: 'Cafés & restaurants', desc: 'Dish reels, weekend offers, events and reviews for Delhi’s food crowd.', to: '/industries/restaurants-cafes' },
      { title: 'Boutiques & fashion', desc: 'New-arrival reels, styling posts and wedding-season collections.', to: '/industries/retail-showrooms' },
      { title: 'Clinics & doctors', desc: 'Doctor introductions and patient-education reels within medical ad rules.', to: '/industries/clinics' },
      { title: 'Coaching & education', desc: 'Results, faculty, demo classes and admission updates.', to: '/industries/education' },
    ],
    local: [
      '**Area tags** — Hauz Khas, CP, Saket, Rajouri Garden, Lajpat Nagar — so nearby people find you',
      '**Hinglish captions and reels** for a mixed Delhi audience',
      '**Festival planning** around Diwali, Karva Chauth, wedding season and New Year',
      '**Collaborations** with Delhi food and lifestyle creators when it fits your budget',
    ],
    ideas: [
      {
        title: 'A café in Hauz Khas or Champa Gali',
        items: [
          'A “table for two, what to order” reel, filmed at the time college students actually visit',
          'A winter-afternoon seating reel in December and January, when outdoor tables are the whole reason to come',
          'A story poll on Thursday — live music or quiz night? — that doubles as a weekend reminder',
        ],
      },
      {
        title: 'A boutique in Lajpat Nagar or Shahpur Jat',
        items: [
          'One lehenga styled for three functions: haldi, sangeet and reception',
          'A trial-room reel answering the most common question: how long does alteration take?',
          'A “how to reach us from the metro gate” reel, pinned to the top of the profile',
        ],
      },
    ],
    faqs: [
      ['Can you visit our Delhi outlet to shoot?', 'Yes. Our team is in Delhi NCR, so on-location shoots can be arranged as an extra. Most months we edit clips you record on your phone.'],
      ['Do you work with small Delhi businesses?', 'Yes — our Brand Presence plan is designed for small shops, clinics and cafés.'],
    ],
  }),

  page('noida', 'Noida', {
    banner: 'Social media management in Noida for restaurants, salons, clinics, real-estate brokers, edtech and startups — Instagram, Facebook and LinkedIn handled every week.',
    h2: 'From Sector 18 cafés to Sector 62 startups',
    intro: [
      'Noida’s businesses range from cafés and salons in Sector 18 and the 50s sectors to clinics in new residential sectors, real-estate brokers along the Expressway, and edtech and IT startups in Sector 62 and 63. All of them are found on Instagram first — and most struggle to post consistently.',
      'We are a Delhi NCR team, so managing [social media](/services/social-media-marketing) for Noida businesses comes naturally: reels from your outlet, society and sector tags, LinkedIn for startups, and replies that turn DMs into bookings.',
    ],
    cards: [
      { title: 'Salons & beauty', desc: 'Before–after reels, offers and booking reminders.', to: '/industries/salons-beauty' },
      { title: 'Real-estate brokers', desc: 'Property walkthrough reels and society updates.', to: '/industries/real-estate' },
      { title: 'Restaurants & cloud kitchens', desc: 'Menu reels, delivery offers and reviews.', to: '/industries/restaurants-cafes' },
      { title: 'Startups & edtech', desc: 'Founder LinkedIn posts and product content.', to: '/services/linkedin-management' },
    ],
    local: [
      '**Sector and society names** in captions and location tags',
      '**Weekend and festival offers** timed for residential sectors',
      '**LinkedIn** for Sector 62–63 startups and IT firms',
      '**Quick DM replies** — Noida customers expect fast answers on prices and slots',
    ],
    ideas: [
      {
        title: 'A salon in Sector 50 or Sector 76',
        items: [
          'A Friday story showing the open slots for Saturday and Sunday, with a WhatsApp button',
          'A reel on what a keratin treatment involves, how long it takes and who should skip it',
          'A “five-minute walk from the metro” route reel for new residents',
        ],
      },
      {
        title: 'A startup in Sector 62',
        items: [
          'A founder post on LinkedIn about one product decision and why it was made',
          'A carousel explaining the problem your product solves, without naming a single feature',
          'A hiring post that shows the actual team and desk, not a stock photo',
        ],
      },
    ],
    faqs: [
      ['Are you near Noida?', 'Yes, our team is in Delhi NCR, so we can meet or shoot in Noida when needed.'],
      ['Can you manage both Instagram and LinkedIn for my startup?', 'Yes — Instagram and Facebook are in every plan, and [LinkedIn management](/services/linkedin-management) can be added.'],
    ],
  }),

  page('greater-noida', 'Greater Noida', {
    banner: 'Social media management in Greater Noida and Greater Noida West for gyms, salons, cafés, schools, coaching and brokers — weekly reels, posts and replies.',
    h2: 'Reach the new families of Greater Noida West',
    intro: [
      'Greater Noida West adds thousands of new families every year, and new gyms, salons, cafés, play schools and coaching centres open in every society market. These residents discover local businesses through Instagram reels, society WhatsApp groups and Facebook — which makes a consistent page a real advantage.',
      'We manage your [social media](/services/social-media-marketing) with society-level tags, offers timed for new residents, and reels that show your space and people.',
    ],
    cards: [
      { title: 'Gyms & fitness studios', desc: 'Transformation reels, trainer intros and membership offers.', to: '/industries/fitness-wellness' },
      { title: 'Play schools & coaching', desc: 'Activity reels, results and admission updates.', to: '/industries/education' },
      { title: 'Salons & spas', desc: 'Service reels, offers and reviews.', to: '/industries/salons-beauty' },
      { title: 'Brokers & builders', desc: 'Resale and new-project walkthroughs.', to: '/industries/real-estate' },
    ],
    local: [
      '**Society names** — Gaur City, Ek Murti, Tech Zone — in captions and tags',
      '**New-resident offers** that reach families who just moved in',
      '**Facebook** alongside Instagram for parents and older residents',
      '**Admission-season content** for schools and coaching institutes',
    ],
    ideas: [
      {
        title: 'A gym in Greater Noida West',
        items: [
          'A 6 am and a 9 pm walkthrough, so office-goers can see how crowded it really is',
          'A trainer answering “can I start after a long gap?” in 30 seconds',
          'A “new to the society?” reel with trial-session details for families who have just moved in',
        ],
      },
      {
        title: 'A play school near Gaur City',
        items: [
          'A day-in-the-classroom reel that shows activities and safety, with parents’ permission for any child’s face',
          'A carousel of the documents parents need for nursery admission',
          'A Facebook post for grandparents and parents with pick-up timings and transport routes',
        ],
      },
    ],
    faqs: [
      ['Do you work with small shops in Greater Noida West?', 'Yes — the Brand Presence plan suits single-outlet businesses.'],
      ['Can you shoot at my gym or salon?', 'Yes, on-location shoots in Greater Noida can be arranged as an extra.'],
    ],
  }),

  page('ghaziabad', 'Ghaziabad', {
    banner: 'Social media management in Ghaziabad for shops, showrooms, clinics, coaching institutes and builders — Hindi and Hinglish reels, posts and quick replies.',
    h2: 'Hindi-first content for a big local market',
    intro: [
      'Ghaziabad is a large, value-conscious market — retailers in Turab Nagar, showrooms on RDC, coaching in Raj Nagar and Vaishali, hospitals and clinics across the city and builders in Raj Nagar Extension. Customers respond to clear Hindi offers, real faces and quick WhatsApp replies.',
      'Our [social media management](/services/social-media-marketing) for Ghaziabad uses Hindi and Hinglish reels, local tags and festive planning, so your page speaks the way your customers do.',
    ],
    cards: [
      { title: 'Shops & showrooms', desc: 'New stock, festive and wedding-season reels.', to: '/industries/retail-showrooms' },
      { title: 'Coaching institutes', desc: 'Results, toppers and batch announcements.', to: '/industries/education' },
      { title: 'Clinics & hospitals', desc: 'Health tips and doctor introductions in Hindi.', to: '/industries/clinics' },
      { title: 'Builders & brokers', desc: 'Project updates and site-visit reels.', to: '/industries/real-estate' },
    ],
    local: [
      '**Hindi and Hinglish** reels and captions',
      '**Area tags** — Raj Nagar, Vaishali, Kavi Nagar, RDC, Crossings Republik',
      '**Festival calendar** — Navratri, Diwali, Karva Chauth and wedding season',
      '**WhatsApp handover** so DM enquiries reach your counter quickly',
    ],
    ideas: [
      {
        title: 'A showroom on RDC or in Turab Nagar',
        items: [
          'A Hindi reel: “shaadi ki shopping ek hi jagah” — three looks in one visit',
          'A stock-arrival video filmed while the boxes are being opened',
          'A parking and entry-gate reel, because that is the question every caller asks',
        ],
      },
      {
        title: 'A coaching centre in Raj Nagar',
        items: [
          'A teacher solving one board-exam question in 60 seconds',
          'A “batch timings and fees process” carousel before each new session',
          'A parent-meeting clip that explains how progress is shared at home',
        ],
      },
    ],
    faqs: [
      ['Can you make reels in Hindi?', 'Yes — Hindi, English or Hinglish, whatever your customers prefer.'],
      ['Can I start with only Instagram and Facebook?', 'Yes, every plan covers both.'],
    ],
  }),

  page('indirapuram', 'Indirapuram', {
    banner: 'Social media management in Indirapuram for cafés, salons, clinics, tutors, boutiques and property dealers — weekly reels and posts that reach nearby societies.',
    h2: 'Be the name every society nearby knows',
    intro: [
      'Indirapuram is dense and local: families from Shakti Khand, Niti Khand, Ahinsa Khand and Vaibhav Khand shop, eat and book services within a few kilometres. The businesses that win are the ones residents keep seeing on Instagram and in their society groups.',
      'We manage your [social media](/services/social-media-marketing) with khand-level tags, resident offers and friendly reels that make you the familiar local choice.',
    ],
    cards: [
      { title: 'Cafés & bakeries', desc: 'Fresh-bake reels, weekend specials and birthday orders.', to: '/industries/restaurants-cafes' },
      { title: 'Salons & beauty', desc: 'Service reels and festive offers.', to: '/industries/salons-beauty' },
      { title: 'Clinics & dentists', desc: 'Doctor intros and patient-education reels.', to: '/industries/dental-clinics' },
      { title: 'Property dealers', desc: 'Resale listings as reels and carousels.', to: '/industries/real-estate' },
    ],
    local: [
      '**Khand and society names** in captions and tags',
      '**Resident offers** and referral posts',
      '**Shipra Mall and Habitat Centre area** tags for discovery',
      '**Fast replies** to price and slot questions',
    ],
    ideas: [
      {
        title: 'A home baker or bakery',
        items: [
          'A cake being finished, with the order deadline for weekend birthdays in the caption',
          'A “flavours available this week” story every Monday',
          'A delivery-area post naming the khands you cover',
        ],
      },
      {
        title: 'A dental clinic in Shakti Khand',
        items: [
          'A dentist explaining when a tooth really needs a root canal',
          'A “first visit for your child” reel that shows the room and the steps',
          'Clinic timings and Sunday availability saved as a highlight',
        ],
      },
    ],
    faqs: [
      ['Do you work in Indirapuram?', 'Yes. Our team is in Delhi NCR and can visit for shoots when needed.'],
      ['I only have a small shop. Is it worth it?', 'Yes — local businesses gain most from being seen regularly. Start with the Brand Presence plan (4 reels, 4 posts and 8 stories a month).'],
    ],
  }),

  page('gurugram', 'Gurugram', {
    banner: 'Social media management in Gurugram for restaurants, salons, real-estate firms, startups and consultants — Instagram, Facebook and LinkedIn handled weekly.',
    h2: 'Premium audiences expect a premium feed',
    intro: [
      'Gurugram’s customers — from Golf Course Road and DLF phases to Sohna Road and Cyber City — expect a polished feed. Restaurants, salons, interior studios, real-estate firms and startups compete for attention from busy, digital-first professionals.',
      'Our [social media management](/services/social-media-marketing) gives Gurugram brands a consistent, premium look: well-edited reels, designed carousels, story highlights and LinkedIn for B2B and founders.',
    ],
    cards: [
      { title: 'Restaurants & bars', desc: 'Ambience reels, chef features and event promos.', to: '/industries/restaurants-cafes' },
      { title: 'Real-estate firms', desc: 'Luxury project walkthroughs and market updates.', to: '/industries/real-estate' },
      { title: 'Startups & B2B', desc: 'Founder and company LinkedIn content.', to: '/services/linkedin-management' },
      { title: 'Interior & architecture studios', desc: 'Project reveals and process reels.', to: '/industries/architects' },
    ],
    local: [
      '**Premium visual style** — consistent colours, typography and editing',
      '**LinkedIn** for Cyber City and Udyog Vihar companies and consultants',
      '**Area tags** — Golf Course Road, Sohna Road, DLF, Sector 29',
      '**English-first captions** with crisp, professional tone',
    ],
    ideas: [
      {
        title: 'A restaurant in Sector 29 or on Golf Course Road',
        items: [
          'A quiet weekday-lunch reel aimed at office teams, with group-booking details',
          'The chef plating one signature dish, with no text on screen except its name',
          'A private-dining walkthrough for birthdays and team dinners',
        ],
      },
      {
        title: 'An interior studio',
        items: [
          'One apartment told in three carousels: plan, materials, finished room',
          'A “what we changed and why” reel from a site visit',
          'A LinkedIn post for developers and corporate clients on a completed workspace',
        ],
      },
    ],
    faqs: [
      ['Can you manage LinkedIn for my Gurugram company?', 'Yes — see [LinkedIn management](/services/linkedin-management); it can be added to an Instagram and Facebook plan.'],
      ['Do you shoot in Gurugram?', 'Yes, on-location shoots can be arranged as an extra.'],
    ],
  }),

  page('faridabad', 'Faridabad', {
    banner: 'Social media management in Faridabad for retailers, clinics, schools, gyms and manufacturers — Hindi-friendly reels, posts and replies every week.',
    h2: 'Local trust, built one reel at a time',
    intro: [
      'Faridabad’s businesses — showrooms in NIT and Sector 15, clinics and hospitals, schools, gyms in Greater Faridabad and manufacturers in the industrial areas — win customers through trust and word of mouth. Instagram and Facebook are where that word of mouth now lives.',
      'We manage your [social media](/services/social-media-marketing) with real faces, Hindi-friendly reels, reviews and offers, plus LinkedIn and catalogue-style posts for manufacturers.',
    ],
    cards: [
      { title: 'Retail & showrooms', desc: 'Product reels and festive offers.', to: '/industries/retail-showrooms' },
      { title: 'Clinics & hospitals', desc: 'Doctor intros and health awareness posts.', to: '/industries/clinics' },
      { title: 'Schools & coaching', desc: 'Events, results and admissions.', to: '/industries/education' },
      { title: 'Manufacturers', desc: 'Factory, product and capability content for buyers.', to: '/industries/manufacturers-exporters' },
    ],
    local: [
      '**Hindi and Hinglish** content for local audiences',
      '**Sector tags** — NIT, Sector 15, 21, Greater Faridabad',
      '**Facebook** alongside Instagram for families and older customers',
      '**LinkedIn and catalogue posts** for industrial businesses',
    ],
    ideas: [
      {
        title: 'A manufacturer in an industrial sector',
        items: [
          'A 30-second machine-to-finished-part reel',
          'A carousel of materials, tolerances and minimum order quantity',
          'A LinkedIn post on how a sample request works, from drawing to dispatch',
        ],
      },
      {
        title: 'A family showroom in NIT or Sector 15',
        items: [
          'The second generation introducing the shop and what has changed',
          'A Hindi reel comparing two products customers often confuse',
          'A festival-week story with extended timings',
        ],
      },
    ],
    faqs: [
      ['Do you manage social media for factories?', 'Yes — product, process and capability posts on LinkedIn, Facebook and Instagram for B2B buyers.'],
      ['Can you post in Hindi?', 'Yes, Hindi, English or Hinglish.'],
    ],
  }),

  page('lucknow', 'Lucknow', {
    banner: 'Social media management in Lucknow for restaurants, sweet shops, boutiques, clinics, coaching and real estate — reels, posts and replies with a local touch.',
    h2: 'Lucknow’s tehzeeb, on your Instagram',
    intro: [
      'Lucknow loves its food, fashion and celebrations — from Aminabad and Hazratganj to Gomti Nagar and Indira Nagar. Restaurants, chikankari boutiques, sweet shops, clinics, coaching institutes and builders all compete for attention on Instagram and Facebook.',
      'Our [social media management](/services/social-media-marketing) for Lucknow businesses mixes Hindi and Urdu-flavoured warmth with clean, modern design — reels that show your craft, festive campaigns and quick replies.',
    ],
    cards: [
      { title: 'Restaurants & sweet shops', desc: 'Kebab, biryani and mithai reels, festive orders.', to: '/industries/restaurants-cafes' },
      { title: 'Chikankari & boutiques', desc: 'Craft reels, new collections and wedding wear.', to: '/industries/retail-showrooms' },
      { title: 'Coaching institutes', desc: 'Toppers, faculty and batch updates.', to: '/industries/education' },
      { title: 'Clinics & hospitals', desc: 'Doctor intros and awareness posts.', to: '/industries/clinics' },
    ],
    local: [
      '**Area tags** — Hazratganj, Gomti Nagar, Aminabad, Indira Nagar, Aliganj',
      '**Festive calendar** — Eid, Diwali, wedding season, Lucknow Mahotsav',
      '**Hindi and Hinglish** captions with local warmth',
      '**Craft storytelling** for chikankari and food businesses',
    ],
    ideas: [
      {
        title: 'A chikankari store in Aminabad or Hazratganj',
        items: [
          'Hand work and machine work side by side, and how to tell the difference',
          'A close-up reel naming the stitches — phanda, murri, bakhiya — on one kurta',
          'A washing and care guide that customers will save',
        ],
      },
      {
        title: 'A sweet shop or restaurant',
        items: [
          'Kebabs or makkhan malai being made early in the morning',
          'A festive-box reel before Eid and Diwali with the last date for orders',
          'A “what to order if it’s your first visit” carousel',
        ],
      },
    ],
    faqs: [
      ['Do you work remotely with Lucknow businesses?', 'Yes — social media management works fully on WhatsApp and calls; shoots can be arranged.'],
      ['Can you sell chikankari through Instagram?', 'Yes — reels, catalogue posts and DM-to-WhatsApp orders, with [Meta ads](/locations/lucknow/meta-ads) when you want more reach.'],
    ],
  }),

  page('meerut', 'Meerut', {
    banner: 'Social media management in Meerut for sports-goods brands, jewellers, showrooms, schools, clinics and builders — reels, posts and replies every week.',
    h2: 'Make Meerut’s best businesses look their best online',
    intro: [
      'Meerut is known for sports goods, jewellery, textiles and a strong education sector, with busy markets in Abu Lane, Begum Bridge and Sadar. Many of these businesses have loyal customers offline but almost no consistent presence on Instagram.',
      'Our [social media management](/services/social-media-marketing) turns your products and shop into weekly reels and posts — and helps manufacturers show their range to buyers across India.',
    ],
    cards: [
      { title: 'Sports-goods brands', desc: 'Product reels and dealer-facing content.', to: '/industries/manufacturers-exporters' },
      { title: 'Jewellers', desc: 'Collection reels and wedding-season posts.', to: '/industries/retail-showrooms' },
      { title: 'Schools & coaching', desc: 'Results, events and admissions.', to: '/industries/education' },
      { title: 'Clinics & hospitals', desc: 'Doctor intros and health awareness posts.', to: '/industries/clinics' },
    ],
    local: [
      '**Product-first reels** for manufacturers and jewellers',
      '**Hindi captions** for local customers; English for out-of-state buyers',
      '**Market tags** — Abu Lane, Begum Bridge, Sadar, Shastri Nagar',
      '**Wedding and festival** campaigns',
    ],
    ideas: [
      {
        title: 'A sports-goods maker',
        items: [
          'A cricket bat from willow cleft to final finish',
          'A carousel on choosing bat weight for a school player',
          'A dealer-facing reel: packing, dispatch and how to ask for the catalogue',
        ],
      },
      {
        title: 'A jeweller in Abu Lane or Sadar',
        items: [
          'How to read a BIS hallmark, filmed on a real piece',
          'Three bridal sets at different weights, shown on a mannequin',
          'A story on appointment slots during the wedding season',
        ],
      },
    ],
    faqs: [
      ['Can social media help a Meerut manufacturer?', 'Yes — product reels and LinkedIn posts help dealers and buyers across India discover your range.'],
      ['Do you need to visit Meerut?', 'Not usually — you send clips and photos and we create everything. Shoots can be arranged.'],
    ],
  }),

  page('agra', 'Agra', {
    banner: 'Social media management in Agra for hotels, restaurants, handicraft and marble shops, footwear brands and clinics — reels for tourists and locals.',
    h2: 'Reach tourists before they arrive — and locals every week',
    intro: [
      'Agra’s hotels, restaurants and handicraft shops serve visitors who plan their trip on Instagram, while footwear makers, clinics and schools serve a large local market. Both need a feed that looks trustworthy and current.',
      'We manage your [social media](/services/social-media-marketing) with reels for travellers, local offers for residents and product content for Agra’s footwear and marble businesses.',
    ],
    cards: [
      { title: 'Hotels & homestays', desc: 'Room tours, rooftop views and booking stories.', to: '/industries/hotels-travel' },
      { title: 'Restaurants', desc: 'Rooftop dining, Mughlai and petha reels.', to: '/industries/restaurants-cafes' },
      { title: 'Marble & handicrafts', desc: 'Craft process reels for tourists and online buyers.', to: '/industries/retail-showrooms' },
      { title: 'Footwear brands', desc: 'Product reels and dealer content.', to: '/industries/manufacturers-exporters' },
    ],
    local: [
      '**English reels** for tourists, Hindi for locals',
      '**Taj-view and landmark tags** for discovery by travellers',
      '**Review and booking highlights** for hotels',
      '**Process reels** that show real craftsmanship',
    ],
    ideas: [
      {
        title: 'A hotel or homestay near the Taj',
        items: [
          'A sunrise-view reel that states honestly which rooms have the view',
          'A carousel on the best time to reach the Taj, with the reminder that it is closed on Fridays',
          'A one-day itinerary guests can save: Taj, Agra Fort, Mehtab Bagh',
        ],
      },
      {
        title: 'A marble-inlay or footwear business',
        items: [
          'A craftsman setting one stone, start to finish',
          'How a marble table is packed for shipping',
          'A size-and-fit reel for the footwear range, with wholesale contact details',
        ],
      },
    ],
    faqs: [
      ['Can you help my Agra hotel get bookings from Instagram?', 'Yes — room tours, reviews and booking highlights, plus [Meta ads](/locations/agra/meta-ads) to reach travellers planning a trip.'],
      ['Do you post in English and Hindi?', 'Yes, depending on who you want to reach.'],
    ],
  }),

  page('kanpur', 'Kanpur', {
    banner: 'Social media management in Kanpur for leather and textile businesses, showrooms, clinics, coaching institutes and restaurants — weekly reels and posts.',
    h2: 'Show what Kanpur makes and sells',
    intro: [
      'Kanpur’s leather, textile and manufacturing businesses, its busy markets in Swaroop Nagar and Mall Road, coaching institutes in Kakadeo and hospitals across the city all have stories worth showing — but few have the time to post every week.',
      'Our [social media management](/services/social-media-marketing) turns your products, people and results into steady reels and posts, with LinkedIn for B2B companies.',
    ],
    cards: [
      { title: 'Leather & textile businesses', desc: 'Product and process content for buyers.', to: '/industries/manufacturers-exporters' },
      { title: 'Coaching institutes', desc: 'Results, faculty and batch updates.', to: '/industries/education' },
      { title: 'Showrooms & retail', desc: 'New stock and festive reels.', to: '/industries/retail-showrooms' },
      { title: 'Clinics & hospitals', desc: 'Doctor intros and awareness posts.', to: '/industries/clinics' },
    ],
    local: [
      '**Area tags** — Swaroop Nagar, Kakadeo, Civil Lines, Mall Road',
      '**Hindi-first** captions and reels',
      '**LinkedIn** for exporters and B2B firms',
      '**Admission-season planning** for Kakadeo coaching',
    ],
    ideas: [
      {
        title: 'A leather-goods business',
        items: [
          'How to tell full-grain leather from split leather',
          'A belt or saddle being hand-finished',
          'A LinkedIn post for buyers on sampling time and export packing',
        ],
      },
      {
        title: 'A coaching institute in Kakadeo',
        items: [
          'A teacher’s tip for one difficult chapter',
          'A hostel, library and class-timing walkthrough for outstation students',
          'A carousel for parents on how to compare two institutes',
        ],
      },
    ],
    faqs: [
      ['Do you manage LinkedIn for Kanpur exporters?', 'Yes — see [LinkedIn management](/services/linkedin-management).'],
      ['Is the smallest plan enough to start?', 'Yes, the Brand Presence plan gives a consistent weekly presence on Instagram and Facebook.'],
    ],
  }),

  page('varanasi', 'Varanasi', {
    banner: 'Social media management in Varanasi for hotels, guest houses, Banarasi saree sellers, restaurants and tour operators — reels for travellers and buyers.',
    h2: 'Banaras is made for reels',
    intro: [
      'Ghats at sunrise, Banarasi silk on the loom, kachori-jalebi mornings — Varanasi’s businesses have content most cities would envy. Hotels and guest houses near the ghats, saree weavers and sellers, restaurants and tour operators can reach travellers and buyers across India and abroad.',
      'We manage your [social media](/services/social-media-marketing) with reels that capture the city, booking-focused stories for stays and tours, and catalogue posts for saree businesses.',
    ],
    cards: [
      { title: 'Hotels & guest houses', desc: 'Ghat-view reels, room tours and reviews.', to: '/industries/hotels-travel' },
      { title: 'Banarasi saree sellers', desc: 'Loom-to-saree reels and collection posts.', to: '/industries/retail-showrooms' },
      { title: 'Restaurants & cafés', desc: 'Food reels for travellers and locals.', to: '/industries/restaurants-cafes' },
      { title: 'Tour operators', desc: 'Aarti, boat ride and itinerary reels.', to: '/industries/hotels-travel' },
    ],
    local: [
      '**English for travellers**, Hindi for local customers',
      '**Ghat and landmark tags** — Dashashwamedh, Assi, Kashi Vishwanath',
      '**Seasonal planning** — Dev Deepawali, festivals and peak travel months',
      '**WhatsApp handover** for bookings and saree orders',
    ],
    ideas: [
      {
        title: 'A guest house near Assi or Dashashwamedh',
        items: [
          'The walk from the nearest road to your door, so guests with luggage know what to expect',
          'A “where to stand for the evening aarti” reel',
          'A Dev Deepawali booking reminder posted weeks ahead',
        ],
      },
      {
        title: 'A Banarasi saree seller',
        items: [
          'Handloom and powerloom compared on the reverse side of the fabric',
          'One saree on the loom, with the time it takes',
          'A video-call shopping reel for buyers outside the city',
        ],
      },
    ],
    faqs: [
      ['Can Instagram bring bookings to my Varanasi guest house?', 'Yes — reels, reviews and booking highlights help, and [Meta ads](/locations/varanasi/meta-ads) reach travellers planning a trip.'],
      ['Can you sell Banarasi sarees through Instagram?', 'Yes — collection reels, catalogue posts and DM-to-WhatsApp orders.'],
    ],
  }),

  page('chandigarh', 'Chandigarh', {
    banner: 'Social media management in Chandigarh for cafés, salons, clinics, immigration consultants, real estate and boutiques — polished reels, posts and replies.',
    h2: 'A city with taste expects a good-looking feed',
    intro: [
      'Chandigarh’s cafés in Sector 7 and 26, salons, clinics, boutiques, immigration and IELTS consultants and real-estate firms serve an audience that notices design. A neat, consistent Instagram and Facebook presence is often the difference between a visit and a scroll.',
      'Our [social media management](/services/social-media-marketing) gives Chandigarh businesses a clean visual style, Punjabi-Hindi-English content where it fits and quick replies to DMs.',
    ],
    cards: [
      { title: 'Cafés & restaurants', desc: 'Ambience and dish reels, events and offers.', to: '/industries/restaurants-cafes' },
      { title: 'Immigration & IELTS', desc: 'Visa updates, success stories and FAQs — honestly.', to: '/industries/immigration-consultants' },
      { title: 'Salons & clinics', desc: 'Service reels and doctor intros.', to: '/industries/skin-hair-clinics' },
      { title: 'Boutiques', desc: 'Collection reels and wedding wear.', to: '/industries/retail-showrooms' },
    ],
    local: [
      '**Sector tags** — 7, 8, 17, 26, 35 and Elante area',
      '**Clean, design-led visuals**',
      '**Punjabi, Hindi or English** captions by audience',
      '**Tricity reach** with Mohali and Panchkula',
    ],
    ideas: [
      {
        title: 'A café in Sector 7 or 26',
        items: [
          'A “table by the window” morning reel for remote workers',
          'A seasonal-menu carousel designed as a clean grid',
          'A Sunday brunch story with live waiting time',
        ],
      },
      {
        title: 'An IELTS or study-visa consultant',
        items: [
          'A band-score myth explained in one minute',
          'A document checklist for the next intake, with the date it was last checked',
          'A Q&A on refusals that explains reasons without promising approval',
        ],
      },
    ],
    faqs: [
      ['Do you work with immigration consultants in Chandigarh?', 'Yes — with honest content only: no guaranteed-visa claims, real updates and FAQs.'],
      ['Can you cover Mohali and Panchkula too?', 'Yes, we tag and target the whole tricity.'],
    ],
  }),

  page('mohali', 'Mohali', {
    banner: 'Social media management in Mohali for IT companies, immigration consultants, clinics, real estate, gyms and cafés — Instagram, Facebook and LinkedIn handled weekly.',
    h2: 'Startups, studios and consultants — all on one feed',
    intro: [
      'Mohali has a growing IT and startup scene in the industrial and Airport Road areas, a large immigration and IELTS market, new residential sectors with gyms and cafés, and hospitals and clinics serving the tricity.',
      'We manage your [social media](/services/social-media-marketing) with LinkedIn for IT firms, honest, helpful content for consultants and lively reels for local businesses.',
    ],
    cards: [
      { title: 'IT companies & startups', desc: 'Hiring, culture and founder LinkedIn content.', to: '/services/linkedin-management' },
      { title: 'Immigration & IELTS', desc: 'Updates, FAQs and student success stories.', to: '/industries/immigration-consultants' },
      { title: 'Gyms & cafés', desc: 'Reels, offers and community posts.', to: '/industries/fitness-wellness' },
      { title: 'Real estate', desc: 'Project and resale walkthroughs.', to: '/industries/real-estate' },
    ],
    local: [
      '**LinkedIn** for Mohali’s IT and startup companies',
      '**Phase and sector tags** — Phase 7, Sector 70, Airport Road, Aerocity',
      '**Punjabi and English** content where it fits',
      '**Tricity audience** with Chandigarh and Panchkula',
    ],
    ideas: [
      {
        title: 'An IT company near Airport Road',
        items: [
          'A “day of a developer here” reel for hiring',
          'A LinkedIn carousel on one problem the team solved, with client names left out',
          'An office walkthrough for candidates coming from other cities',
        ],
      },
      {
        title: 'A gym or café in the Phase markets',
        items: [
          'A trainer’s form-correction clip on one common exercise',
          'A late-evening menu reel for people leaving the office',
          'A match-day story during the cricket season at the Mohali and Mullanpur stadiums',
        ],
      },
    ],
    faqs: [
      ['Can you manage LinkedIn hiring posts for my IT company?', 'Yes — company page, culture and hiring posts, plus founder content.'],
      ['Do you work with Mohali immigration consultants?', 'Yes, with honest content and no guaranteed-visa claims.'],
    ],
  }),

  page('panchkula', 'Panchkula', {
    banner: 'Social media management in Panchkula for clinics, schools, salons, gyms, cafés and property dealers — weekly reels, posts and replies for local families.',
    h2: 'Local families, local favourite',
    intro: [
      'Panchkula is a calm, family-oriented city where clinics, schools, salons, gyms, cafés and property dealers depend on local reputation. Residents discover and compare businesses on Instagram and Facebook, and ask friends before they visit.',
      'Our [social media management](/services/social-media-marketing) keeps your page warm and active — real faces, reviews, offers and quick replies.',
    ],
    cards: [
      { title: 'Clinics & dentists', desc: 'Doctor intros and patient education.', to: '/industries/dental-clinics' },
      { title: 'Schools & coaching', desc: 'Events, achievements and admissions.', to: '/industries/education' },
      { title: 'Salons & gyms', desc: 'Service reels and membership offers.', to: '/industries/salons-beauty' },
      { title: 'Property dealers', desc: 'Listings as reels and carousels.', to: '/industries/real-estate' },
    ],
    local: [
      '**Sector tags** across Panchkula',
      '**Facebook** for families alongside Instagram',
      '**Review-led content** for trust',
      '**Tricity reach** with Chandigarh and Mohali',
    ],
    ideas: [
      {
        title: 'A clinic or dental practice',
        items: [
          'A doctor explaining what to bring to a first appointment',
          'A seasonal-health carousel for allergy and dengue months',
          'Timings, parking and wheelchair access saved as a highlight',
        ],
      },
      {
        title: 'A school, tuition centre or hobby class',
        items: [
          'A teacher introducing next month’s activity',
          'An admission-steps carousel for parents moving within the Tricity',
          'A Sunday reel for families stopping in Panchkula on the way to Kasauli or Morni Hills',
        ],
      },
    ],
    faqs: [
      ['Is social media worth it for a small Panchkula clinic?', 'Yes — patients check pages before booking. Start with the Brand Presence plan (4 reels, 4 posts and 8 stories a month).'],
      ['Can you shoot in Panchkula?', 'On-location shoots can be arranged as an extra.'],
    ],
  }),

  page('ludhiana', 'Ludhiana', {
    banner: 'Social media management in Ludhiana for hosiery and garment brands, manufacturers, showrooms, restaurants and clinics — product reels, posts and replies.',
    h2: 'Ludhiana makes it — Instagram sells it',
    intro: [
      'Ludhiana’s hosiery, garment, cycle-parts and machinery makers, its showrooms on Ferozepur Road and in Sarabha Nagar, and its restaurants and clinics have great products — but often a sleepy Instagram and Facebook page.',
      'We manage your [social media](/services/social-media-marketing) with product reels for retail and wholesale buyers, festive campaigns, Punjabi-Hindi content and LinkedIn for B2B.',
    ],
    cards: [
      { title: 'Hosiery & garment brands', desc: 'Collection reels for retailers and online buyers.', to: '/industries/ecommerce-d2c' },
      { title: 'Manufacturers', desc: 'Product, process and dealer content.', to: '/industries/manufacturers-exporters' },
      { title: 'Showrooms', desc: 'Wedding and festive reels.', to: '/industries/retail-showrooms' },
      { title: 'Restaurants', desc: 'Punjabi food reels and offers.', to: '/industries/restaurants-cafes' },
    ],
    local: [
      '**Wholesale and retail** content for different buyers',
      '**Punjabi, Hindi and English** captions',
      '**Area tags** — Sarabha Nagar, Model Town, Ferozepur Road',
      '**LinkedIn** for exporters and industrial firms',
    ],
    ideas: [
      {
        title: 'A knitwear or hosiery brand',
        items: [
          'Yarn to finished sweater in 30 seconds',
          'A pre-winter wholesale reel in August and September, when retailers are buying',
          'A carousel on fabric weight, sizes per box and how to get the catalogue',
        ],
      },
      {
        title: 'A showroom on Ferozepur Road or in Sarabha Nagar',
        items: [
          'A Punjabi reel with the owner choosing three wedding looks',
          'An NRI-season story in December with appointment and video-call options',
          'A “what’s new this week” rack walkthrough',
        ],
      },
    ],
    faqs: [
      ['Can Instagram bring wholesale enquiries?', 'Yes — catalogue posts, reels and DM-to-WhatsApp handover work well for garment brands.'],
      ['Do you post in Punjabi?', 'Yes, Punjabi, Hindi or English depending on your customers.'],
    ],
  }),

  page('jaipur', 'Jaipur', {
    banner: 'Social media management in Jaipur for hotels, restaurants, jewellers, handicraft and textile brands, wedding businesses and clinics — reels and posts every week.',
    h2: 'Jaipur’s colour deserves a feed to match',
    intro: [
      'Jaipur’s hotels and cafés, jewellers in Johari Bazaar, block-print and textile brands, wedding venues and planners, and clinics in Malviya Nagar and C-Scheme all have rich visual stories — and audiences on Instagram in India and abroad.',
      'Our [social media management](/services/social-media-marketing) turns that colour into consistent reels, collection posts and booking-focused stories.',
    ],
    cards: [
      { title: 'Hotels & cafés', desc: 'Heritage-stay reels, rooftop dining and reviews.', to: '/industries/hotels-travel' },
      { title: 'Jewellers & textiles', desc: 'Collection and craft reels.', to: '/industries/retail-showrooms' },
      { title: 'Wedding businesses', desc: 'Venue tours, decor and real wedding reels.', to: '/industries/events-weddings' },
      { title: 'Clinics', desc: 'Doctor intros and patient education.', to: '/industries/clinics' },
    ],
    local: [
      '**English for travellers and online buyers**, Hindi for locals',
      '**Landmark and area tags** — Johari Bazaar, C-Scheme, Malviya Nagar, Vaishali Nagar',
      '**Wedding-season** content calendar',
      '**Craft storytelling** for handmade brands',
    ],
    ideas: [
      {
        title: 'A block-print or jewellery brand',
        items: [
          'A printer in Sanganer or Bagru placing the block, layer by layer',
          'Kundan and polki explained on two real pieces',
          'A how-we-ship carousel for buyers in other countries',
        ],
      },
      {
        title: 'A heritage hotel or wedding venue',
        items: [
          'The same courtyard by day, at dusk and set for a mehendi',
          'A guest-capacity and room-count carousel, because planners ask that first',
          'A short reel on the best months for an outdoor function',
        ],
      },
    ],
    faqs: [
      ['Can you help my Jaipur brand sell online through Instagram?', 'Yes — collection reels, catalogue posts and DM-to-WhatsApp orders, with ads when you need reach.'],
      ['Do you manage wedding venue pages?', 'Yes — venue tours, decor reels and enquiry handling.'],
    ],
  }),

  page('dehradun', 'Dehradun', {
    banner: 'Social media management in Dehradun for schools, coaching institutes, cafés, homestays, clinics and real estate — reels, posts and replies every week.',
    h2: 'From Rajpur Road cafés to hill-view homestays',
    intro: [
      'Dehradun is an education hub with a lively café scene on Rajpur Road, a growing number of homestays and resorts towards Mussoorie, and clinics and builders serving new residents. Students, parents and travellers all research on Instagram.',
      'We manage your [social media](/services/social-media-marketing) with reels for travellers, trust-building content for schools and clinics, and lively posts for cafés.',
    ],
    cards: [
      { title: 'Schools & coaching', desc: 'Campus life, results and admissions.', to: '/industries/education' },
      { title: 'Cafés & restaurants', desc: 'Ambience and food reels.', to: '/industries/restaurants-cafes' },
      { title: 'Homestays & resorts', desc: 'Mountain-view room tours and booking stories.', to: '/industries/hotels-travel' },
      { title: 'Clinics', desc: 'Doctor intros and health awareness.', to: '/industries/clinics' },
    ],
    local: [
      '**Area tags** — Rajpur Road, Jakhan, Prem Nagar, towards Mussoorie',
      '**Season planning** for tourist months and admissions',
      '**Parent-friendly** content for schools',
      '**Booking highlights** for homestays',
    ],
    ideas: [
      {
        title: 'A homestay on the Mussoorie side',
        items: [
          'The view from the room this morning, not from last season',
          'A road, parking and weather update before long weekends',
          'A “three quiet places within 30 minutes” carousel',
        ],
      },
      {
        title: 'A boarding school or coaching institute',
        items: [
          'A house or hostel routine from wake-up to lights-out',
          'A carousel for out-of-town parents on admission tests and visit days',
          'A teacher explaining how first-time boarders settle in',
        ],
      },
    ],
    faqs: [
      ['Can Instagram bring bookings for my Dehradun homestay?', 'Yes — room tours, reviews and booking highlights, plus ads in peak season.'],
      ['Do you work remotely?', 'Yes, fully on WhatsApp and calls; shoots can be arranged.'],
    ],
  }),

  page('hyderabad', 'Hyderabad', {
    banner: 'Social media management in Hyderabad for restaurants, real-estate projects, clinics, salons, startups and boutiques — reels in English, Telugu-friendly content and quick replies.',
    h2: 'Biryani reels to villa-plot walkthroughs',
    intro: [
      'Hyderabad’s restaurants, real-estate projects towards Shadnagar, Kokapet and Shamshabad, clinics, salons, boutiques and Hitech City startups all compete on Instagram. We already make real-estate and AI video content for Hyderabad-area projects, so we know what works here.',
      'Our [social media management](/services/social-media-marketing) gives Hyderabad businesses consistent reels, posts and stories — English or Telugu-friendly — with LinkedIn for startups and B2B firms.',
    ],
    cards: [
      { title: 'Real-estate projects', desc: 'Plot and villa walkthroughs, location and price highlights.', to: '/industries/real-estate' },
      { title: 'Restaurants & cloud kitchens', desc: 'Biryani, Irani café and delivery reels.', to: '/industries/restaurants-cafes' },
      { title: 'Clinics & salons', desc: 'Doctor intros and service reels.', to: '/industries/skin-hair-clinics' },
      { title: 'Startups', desc: 'Founder and company LinkedIn posts.', to: '/services/linkedin-management' },
    ],
    local: [
      '**Area tags** — Banjara Hills, Jubilee Hills, Gachibowli, Kondapur, Hitech City',
      '**Telugu-friendly** captions where your customers prefer it',
      '**AI video reels** for property projects without a shoot every week',
      '**LinkedIn** for Hitech City companies',
    ],
    ideas: [
      {
        title: 'A villa-plot or apartment project',
        items: [
          'A drive from the nearest ORR exit to the site gate, timed on screen',
          'A carousel on what to check: layout approval, RERA number and title documents',
          'An AI presenter reel in Telugu and one in English with the same script',
        ],
      },
      {
        title: 'A restaurant or cloud kitchen',
        items: [
          'The dum being opened on a fresh handi of biryani',
          'A haleem-season reel during Ramzan with pre-order timings',
          'An Irani chai and Osmania biscuit reel for the evening crowd',
        ],
      },
    ],
    faqs: [
      ['Do you work with Hyderabad real-estate projects?', 'Yes — we already make real-estate ads and AI videos for Hyderabad-area villa-plot projects. See our [case studies](/case-studies).'],
      ['Can you post in Telugu?', 'Yes, Telugu-friendly captions can be added where your audience prefers it.'],
    ],
  }),

  page('bengaluru', 'Bengaluru', {
    banner: 'Social media management in Bengaluru for startups, D2C brands, cafés, clinics, gyms and real estate — Instagram, Facebook and LinkedIn handled weekly.',
    h2: 'Built for startup-speed brands',
    intro: [
      'Bengaluru’s startups, D2C brands, cafés and breweries in Indiranagar and Koramangala, gyms, clinics and real-estate projects towards Whitefield and Sarjapur all compete for a digital-first audience that scrolls fast and expects quality.',
      'We manage your [social media](/services/social-media-marketing) with sharp reels, carousels that get saved, LinkedIn for founders and companies, and a monthly report your team can actually use.',
    ],
    cards: [
      { title: 'Startups & SaaS', desc: 'Founder LinkedIn, product and hiring content.', to: '/industries/startups-saas' },
      { title: 'D2C brands', desc: 'Product reels, UGC-style videos and launches.', to: '/industries/ecommerce-d2c' },
      { title: 'Cafés & restaurants', desc: 'Ambience and menu reels.', to: '/industries/restaurants-cafes' },
      { title: 'Gyms & wellness', desc: 'Transformation and trainer reels.', to: '/industries/fitness-wellness' },
    ],
    local: [
      '**Area tags** — Indiranagar, Koramangala, HSR, Whitefield, Sarjapur Road',
      '**LinkedIn** for founders and B2B companies',
      '**AI and UGC-style videos** for D2C launches',
      '**English-first**, crisp tone',
    ],
    ideas: [
      {
        title: 'A D2C brand',
        items: [
          'A customer question answered by the founder on camera',
          'Three openings for the same product reel, so you learn which one holds attention',
          'A packing-and-dispatch reel that shows what arrives at the door',
        ],
      },
      {
        title: 'A café or fitness studio in Indiranagar or HSR',
        items: [
          'A “good for laptops?” reel: plug points, noise and Wi-Fi',
          'A rainy-evening offer kept ready to post when the weather turns',
          'A 7 am class reel for people trying to beat the traffic',
        ],
      },
    ],
    faqs: [
      ['Do you work with Bengaluru startups remotely?', 'Yes — fully remote on Slack/WhatsApp, calls and shared folders.'],
      ['Can you make UGC-style videos for our D2C brand?', 'Yes — including [AI UGC video ads](/services/ai-ugc-ads).'],
    ],
  }),

  page('pune', 'Pune', {
    banner: 'Social media management in Pune for cafés, coaching and colleges, clinics, real estate, salons and startups — reels, posts and replies every week.',
    h2: 'Students, professionals and families — one city',
    intro: [
      'Pune mixes a huge student population, IT professionals in Hinjewadi and Kharadi, families in new suburbs and a strong café culture in Koregaon Park, Baner and Viman Nagar. Each audience lives on Instagram, and each expects something different.',
      'Our [social media management](/services/social-media-marketing) plans content for the audience you want — student offers, professional services or family-friendly reels — and keeps it consistent.',
    ],
    cards: [
      { title: 'Cafés & restaurants', desc: 'Weekend, student and date-night reels.', to: '/industries/restaurants-cafes' },
      { title: 'Coaching & colleges', desc: 'Results, campus life and admissions.', to: '/industries/education' },
      { title: 'Real estate', desc: 'Project walkthroughs in growing suburbs.', to: '/industries/real-estate' },
      { title: 'Clinics & salons', desc: 'Doctor intros and service reels.', to: '/industries/clinics' },
    ],
    local: [
      '**Area tags** — Koregaon Park, Baner, Viman Nagar, Hinjewadi, Kothrud',
      '**English, Hindi or Marathi-friendly** captions',
      '**Student-season planning** for colleges and coaching',
      '**LinkedIn** for IT services and startups',
    ],
    ideas: [
      {
        title: 'A café in Koregaon Park, Baner or Kothrud',
        items: [
          'A group-of-four order reel priced for students',
          'A monsoon reel with hot snacks and seating that stays dry',
          'A caption in Marathi and English for the same post, to see which gets more saves',
        ],
      },
      {
        title: 'A coaching class or college',
        items: [
          'A faculty member explaining one exam change',
          'A hostel and PG area guide for students arriving in June and July',
          'A placement-process carousel that explains the steps instead of making promises',
        ],
      },
    ],
    faqs: [
      ['Can you post in Marathi?', 'Yes, Marathi-friendly captions can be added where it suits your audience.'],
      ['Do you work remotely with Pune businesses?', 'Yes, fully remote; shoots can be arranged.'],
    ],
  }),

  page('mumbai', 'Mumbai', {
    banner: 'Social media management in Mumbai for restaurants, salons, boutiques, real estate, clinics, startups and creators — reels, posts and replies every week.',
    h2: 'Keep up with the fastest feed in India',
    intro: [
      'Mumbai’s restaurants and bars in Bandra and Lower Parel, salons and boutiques, real-estate projects across the suburbs, clinics, startups and personal brands compete in the most crowded feed in the country. Consistency and quality are the minimum.',
      'We manage your [social media](/services/social-media-marketing) with sharp reels, premium design, LinkedIn for professionals and quick DM handling.',
    ],
    cards: [
      { title: 'Restaurants & bars', desc: 'Ambience, chef and event reels.', to: '/industries/restaurants-cafes' },
      { title: 'Salons & boutiques', desc: 'Service and collection reels.', to: '/industries/salons-beauty' },
      { title: 'Real estate', desc: 'Project walkthroughs and launches.', to: '/industries/real-estate' },
      { title: 'Founders & professionals', desc: 'Personal brand Instagram and LinkedIn.', to: '/services/linkedin-management' },
    ],
    local: [
      '**Area tags** — Bandra, Andheri, Lower Parel, Powai, Thane',
      '**Premium edit style** for a demanding audience',
      '**Personal-brand content** for founders, doctors and consultants',
      '**English and Hindi** captions',
    ],
    ideas: [
      {
        title: 'A restaurant in Bandra or Lower Parel',
        items: [
          'A “ready in 15 minutes” lunch reel for office crowds',
          'A monsoon-evening reel filmed at the window tables',
          'A Ganeshotsav special menu with the dates it is available',
        ],
      },
      {
        title: 'A property consultant or salon in the suburbs',
        items: [
          'A flat walkthrough that states carpet area and distance to the station',
          'A carousel on the costs beyond the flat price: stamp duty, registration and parking',
          'A salon reel on appointments that fit before the 9 am local',
        ],
      },
    ],
    faqs: [
      ['Do you work remotely with Mumbai businesses?', 'Yes — fully remote on WhatsApp, calls and shared folders.'],
      ['Can you manage a personal brand Instagram?', 'Yes — founder-led reels and scripts written in your voice.'],
    ],
  }),
];

const NAMES = Object.fromEntries(pages.map((p) => [p.city, p.label.replace('Social media marketing agency in ', '')]));

const answers = Object.fromEntries(pages.map((p) => [
  `/locations/${p.city}/${SERVICE}`,
  {
    q: `Who offers social media management in ${NAMES[p.city]}?`,
    a: `Orizova Digital, a Delhi NCR agency, manages Instagram, Facebook and LinkedIn for ${NAMES[p.city]} businesses — ${p.blocks[0].items.slice(0, 3).map((c) => c.title.toLowerCase()).join(', ')} — with a monthly content calendar, reels, posts, stories, captions, posting and replies. Plans differ by the number of reels, posts and stories; paid ads are separate.`,
  },
]));

const socialCities = { pages, answers, NAMES };
export default socialCities;
