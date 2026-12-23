// Jaipur: city hub + city × service pages (original copy for this market).
const hub = {
  slug: 'jaipur',
  city: 'Jaipur',
  region: 'Rajasthan',
  tagline: 'Websites, SEO & ads for Jaipur hotels, jewellers, handicraft exporters, coaching institutes and local businesses — C-Scheme to Mansarovar, Johari Bazaar to Sitapura',
  intro:
    "Jaipur sells to the world. Heritage hotels and havelis host travellers from every continent, jewellers in Johari Bazaar and gem exporters ship across borders, and block-print and handicraft businesses from Sanganer and Bagru sell to buyers in Europe and the US. Alongside them, a fast-growing city of clinics, schools, coaching institutes, cafes and housing projects competes for local families. Orizova Digital builds websites, SEO and ads for both markets.",
  areas: ['C-Scheme', 'Malviya Nagar', 'Vaishali Nagar', 'Mansarovar', 'Raja Park', 'Tonk Road', 'Jagatpura', 'Sitapura', 'Johari & Bapu Bazaar', 'Ajmer Road'],
  industries: ['Hotels, havelis & tour operators', 'Jewellery & gemstones', 'Handicrafts & textile exports', 'Coaching institutes', 'Clinics & hospitals', 'Wedding venues & planners'],
  focus:
    'For tourism and export businesses we focus on direct bookings and international enquiries — fast, beautiful websites, multilingual content where needed and search visibility outside India. For local businesses we focus on Google Maps, reviews and city-targeted ads.',
  sections: [
    {
      type: 'prose',
      tag: 'The Jaipur market',
      h2: 'Visitors, exporters and a growing local city',
      paras: [
        'A large share of Jaipur’s business comes from people who are not in Jaipur yet: tourists comparing heritage stays, couples planning a destination wedding, importers looking for block-printed textiles, and gem buyers searching for a reliable supplier. They find you on Google, Instagram and booking platforms — and the businesses with their own strong website win direct bookings and enquiries without paying heavy commissions.',
        'The local market is just as important. Mansarovar, Vaishali Nagar, Malviya Nagar and Jagatpura are home to families choosing clinics, schools, gyms and restaurants, while coaching institutes compete for students from across Rajasthan. For them, Google Maps rankings, reviews and well-timed lead campaigns make the difference.',
      ],
    },
    {
      type: 'cards',
      tag: 'Where to start',
      h2: 'Popular starting points in Jaipur',
      items: [
        { title: 'Website development in Jaipur', desc: 'Hotel, jewellery, export and local business websites.', to: '/locations/jaipur/website-development', cta: 'Websites in Jaipur' },
        { title: 'SEO in Jaipur', desc: 'Local SEO and international visibility for Jaipur businesses.', to: '/locations/jaipur/seo', cta: 'SEO company in Jaipur' },
        { title: 'Hotels & tourism', desc: 'Direct-booking websites and Google visibility for stays and tours.', to: '/industries/hotels-travel' },
        { title: 'Handicraft & textile exporters', desc: 'Catalogue websites and buyer enquiries from abroad.', to: '/industries/manufacturers-exporters' },
      ],
    },
  ],
  faqs: [
    ['Do you work with businesses in Jaipur?', 'Yes. Our team is based in Delhi NCR and works with Jaipur clients over calls, video meetings and WhatsApp.'],
    ['Can you help a heritage hotel get more direct bookings?', 'Yes — a fast, photo-led website with room pages, an enquiry or booking engine link, Google Business Profile and Hotel listing optimisation, and content for travellers. See [hotel & travel marketing](/industries/hotels-travel).'],
    ['Can you build a website for a jewellery or gemstone exporter?', 'Yes — catalogues with clear product details, certification information you provide, and enquiry forms for trade buyers in India and abroad.'],
    ['Do you market wedding venues in Jaipur?', 'Yes. We build venue websites with galleries and capacity details, and run Meta and Google campaigns for wedding enquiries. See [events & weddings](/industries/events-weddings).'],
    ['Can content be in Hindi as well as English?', 'Yes, and for tourism businesses we can add sections in other languages where you have international guests.'],
  ],
};

const pages = [
  {
    city: 'jaipur',
    service: 'website-development',
    label: 'Website development company in Jaipur',
    banner: 'Websites for Jaipur hotels and havelis, jewellers, handicraft exporters, wedding venues, coaching institutes and local businesses — beautiful, fast and built for enquiries.',
    intro: {
      h2: 'Jaipur deserves websites as good as its craft',
      paras: [
        'Jaipur businesses are often famous for beautiful work — architecture, jewellery, textiles, hospitality — but their websites rarely show it. Slow image galleries, outdated templates and missing contact details send visitors back to Google, or to a booking portal that takes a commission.',
        'Orizova Digital designs websites that do justice to what you make or offer, while staying fast enough to load on a phone in a hotel lobby or an importer’s office. Large, optimised images, clear information, simple enquiry and booking flows, and SEO from the first day.',
        'Selling jewellery or textiles directly? A [Shopify or WooCommerce store](/services/ecommerce-solutions) may suit you better than a brochure site. Compare both routes on our [website development services](/services/website-development) page.',
      ],
    },
    blocks: [
      {
        type: 'cards',
        tag: 'Popular in Jaipur',
        h2: 'Websites we build for Jaipur businesses',
        items: [
          { title: 'Hotel & haveli websites', desc: 'Room pages, galleries, location guides and direct-booking enquiries.', to: '/industries/hotels-travel' },
          { title: 'Jewellery & gemstone sites', desc: 'Collections, product details, store visits and trade enquiries.', to: '/industries/retail-showrooms' },
          { title: 'Handicraft & textile export sites', desc: 'Catalogues for block prints, home décor and handicrafts with MOQ and sampling information.', to: '/industries/manufacturers-exporters' },
          { title: 'Wedding venue websites', desc: 'Spaces, capacities, packages, galleries and date enquiries.', to: '/industries/events-weddings' },
          { title: 'Coaching institute websites', desc: 'Courses, batches, faculty, genuine results and admission forms.', to: '/industries/education' },
          { title: 'Online stores', desc: 'Sell jewellery, textiles or décor across India and internationally.', to: '/industries/ecommerce-d2c' },
        ],
      },
      {
        type: 'prose',
        tag: 'Local details',
        h2: 'What a Jaipur website should get right',
        bullets: [
          'Photography first — but compressed and lazy-loaded so pages stay fast',
          'Clear location context for visitors: distance from the old city, airport and key landmarks',
          'Direct enquiry and booking options alongside any third-party platforms you use',
          'For exporters: product specifications, sampling process, MOQ and shipping information',
          'Content in Hindi for local customers and English (or more) for visitors and buyers',
        ],
      },
      {
        type: 'process',
        h2: 'How we build Jaipur websites',
        steps: [
          { title: 'Brief', desc: 'Your audience, your best work and how bookings or enquiries happen.' },
          { title: 'Structure', desc: 'Pages for rooms, collections or products, and the searches they target.' },
          { title: 'Visual design', desc: 'A look that matches your brand and heritage.' },
          { title: 'Build', desc: 'Fast code, image optimisation, forms, WhatsApp and tracking.' },
          { title: 'Launch', desc: 'Connected to Google, social profiles and booking platforms.' },
        ],
      },
      {
        type: 'prose',
        tag: 'Cost',
        h2: 'Website development cost in Jaipur',
        paras: [
          'The price depends on pages, photography, languages and features like booking engines or online stores. We send a fixed, itemised quote after a short call and can phase larger projects. Read our [website cost guide](/blog/website-cost-in-delhi-ncr) for the factors that matter.',
        ],
      },
      {
        type: 'faq',
        faqs: [
          ['Can you connect our website to a hotel booking engine?', 'Yes, we can link or embed the booking engine you use, and add direct enquiry forms and WhatsApp.'],
          ['Can you take product photos?', 'We work with your existing photos or coordinate with a local photographer. Good photos make a big difference for Jaipur businesses.'],
          ['Do you build multilingual websites?', 'Yes — English and Hindi most often, and other languages for tourism businesses with international guests.'],
          ['Can you also do SEO?', 'Yes — see [SEO in Jaipur](/locations/jaipur/seo).'],
        ],
      },
    ],
  },
  {
    city: 'jaipur',
    service: 'seo',
    label: 'SEO company in Jaipur',
    banner: 'Local SEO for Jaipur clinics, coaching institutes and shops, and search visibility for hotels, jewellers and exporters who sell to visitors and buyers outside Jaipur.',
    intro: {
      h2: 'Be found by locals, visitors and buyers',
      paras: [
        'Jaipur businesses are searched for in three ways: by locals looking for something nearby ("dentist in Vaishali Nagar"), by visitors planning a trip ("heritage hotel near Hawa Mahal"), and by buyers looking for a supplier ("block print fabric manufacturer Jaipur"). Each needs a different mix of Google Maps, website content and authority.',
        'We identify which searches bring your best customers, then build the pages, profiles and reviews to win them — with transparent monthly reporting.',
      ],
    },
    blocks: [
      {
        type: 'prose',
        tag: 'What we do',
        h2: 'Our SEO services in Jaipur',
        bullets: [
          'Google Business Profile optimisation, including hotel-specific attributes where relevant',
          'Review routines for local businesses and guidance on responding to traveller reviews',
          'Product and category SEO for jewellers, textile and handicraft businesses',
          'Destination and experience content for hotels and tour operators',
          'Technical SEO for image-heavy websites',
          'Monthly reports on rankings, traffic and enquiries',
        ],
      },
      {
        type: 'cards',
        tag: 'Industries',
        h2: 'Jaipur industries we often help',
        items: [
          { title: 'Hotels & tour operators', desc: 'Direct-booking visibility and destination content.', to: '/industries/hotels-travel' },
          { title: 'Exporters & manufacturers', desc: 'Product rankings for international buyers.', to: '/industries/manufacturers-exporters' },
          { title: 'Coaching institutes', desc: 'Course and exam pages that rank before admissions.', to: '/industries/education' },
          { title: 'Clinics', desc: 'Maps visibility and treatment pages.', to: '/industries/clinics' },
        ],
      },
      {
        type: 'prose',
        tag: 'Jaipur specifics',
        h2: 'Colonies, bazaars and the tourist map',
        paras: [
          'Locals search by colony — Mansarovar, Vaishali Nagar, Malviya Nagar, Raja Park — while visitors search by landmark: Amer, Hawa Mahal, City Palace, the old city bazaars. Your website and Google profile should speak both languages: the colony you are in and the landmarks you are near.',
          'For export businesses, rankings depend more on clear product pages and trade credibility than on location. Specific product names and specifications often rank faster than broad terms.',
        ],
      },
      {
        type: 'faq',
        faqs: [
          ['Can SEO help a hotel reduce dependence on booking portals?', 'Yes, over time. A strong website, Google profile and helpful content can bring more direct enquiries, though most hotels continue to use portals as well.'],
          ['How long does SEO take in Jaipur?', 'Local improvements can show in weeks; competitive tourism and product searches take several months.'],
          ['Can you rank us in other countries?', 'We can target international searches with the right content and technical setup; results depend on competition in each market.'],
          ['Do you offer Google Ads too?', 'Yes — see our [Google Ads service](/services/google-ads).'],
        ],
      },
    ],
  },
];

const answers = {
  '/locations/jaipur': {
    q: 'Which digital marketing agency works with Jaipur businesses?',
    a: 'Orizova Digital builds websites and runs SEO, Google Ads and Meta Ads for Jaipur businesses — heritage hotels and tour operators, jewellers and gem exporters, block-print and handicraft exporters, wedding venues, coaching institutes, clinics and local shops in areas like C-Scheme, Mansarovar, Vaishali Nagar and Malviya Nagar. Its Delhi NCR team works with Jaipur clients remotely.',
  },
  '/locations/jaipur/website-development': {
    q: 'Who builds websites for Jaipur hotels, jewellers and exporters?',
    a: 'Orizova Digital builds fast, photo-led websites for Jaipur hotels and havelis, jewellers, handicraft and textile exporters, wedding venues, coaching institutes and local businesses. Sites include direct enquiry or booking options, optimised galleries, Hindi and English content and SEO setup, with fixed, itemised quotes.',
  },
  '/locations/jaipur/seo': {
    q: 'Who does SEO for Jaipur businesses?',
    a: 'Orizova Digital does SEO for Jaipur businesses across three kinds of search: local searches by colony for clinics, coaching institutes and shops; visitor searches by landmark for hotels and tour operators; and supplier searches for jewellers, textile and handicraft exporters. Work covers Google Business Profile, reviews, product and destination content and technical SEO.',
  },
};

const meta = {
  '/locations/jaipur': { title: 'Digital Marketing Agency in Jaipur | Orizova Digital', description: 'Websites, SEO and ads for Jaipur hotels, jewellers, handicraft exporters, wedding venues, coaching institutes and local businesses.', h1: 'Digital Marketing Agency in Jaipur' },
  '/locations/jaipur/website-development': { title: 'Website Development Company in Jaipur | Orizova', description: 'Photo-led, fast websites for Jaipur hotels, jewellers, exporters, wedding venues and coaching institutes — direct enquiries, SEO-ready, fixed quote.', h1: 'Website Development Company in Jaipur' },
  '/locations/jaipur/seo': { title: 'SEO Company in Jaipur – Local, Hotel & Export SEO', description: 'SEO for Jaipur: Google Maps for local businesses, direct-booking visibility for hotels and product SEO for jewellers and handicraft exporters.', h1: 'SEO Company in Jaipur' },
};

const city = { hub, pages, answers, meta };
export default city;
