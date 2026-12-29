// Kochi: city hub + website development (original copy, Dec 2026).
// Remote work from Delhi NCR: no local office, clients or results claimed.
const hub = {
  slug: 'kochi',
  city: 'Kochi',
  region: 'Kerala',
  tagline: 'Websites, Meta ads, SEO, AI videos and WhatsApp automation for Kochi resorts and tour operators, hospitals and Ayurveda centres, study-abroad consultants, seafood and spice exporters and Infopark companies',
  intro:
    'A Kochi business often has customers in three places at once: across the city, elsewhere in India, and in the Gulf. A resort sells to a couple in Delhi, a builder sells a flat to a family in Dubai, and a clinic in Kaloor treats patients from Thrissur. Orizova Digital works with Kochi businesses remotely on websites, ads and WhatsApp that serve each of those customers properly.',
  areas: ['MG Road & Marine Drive', 'Kakkanad & Infopark', 'Edappally & Palarivattom', 'Kaloor & Kadavanthra', 'Fort Kochi & Mattancherry', 'Vyttila & Tripunithura', 'Aluva & Kalamassery', 'Angamaly'],
  industries: ['Resorts, homestays & tours', 'Hospitals & Ayurveda', 'Study-abroad & immigration', 'Real estate for NRIs', 'Seafood, spices & exports', 'Gold & bridal wear', 'IT & startups', 'Restaurants & cafes'],
  focus:
    'We start by splitting the audience. Travellers from north India need Hindi or English ads and clear packages. Kerala families respond to Malayalam. NRI buyers need evening calls in their time zone, video walkthroughs and documents they can check. One campaign for all three wastes money.',
  sections: [
    {
      type: 'prose',
      tag: 'The Kochi market',
      h2: 'Your next customer may be four hours away by flight',
      paras: [
        'Tourism, property and healthcare in Kochi depend on people who decide from far away. They cannot drop in, so they judge photos, reviews, reply speed and how clearly you explain the next step. A page that loads slowly on a phone in Sharjah is a lost enquiry.',
        'Being based in Delhi NCR helps with one part of this: we know how north Indian travellers search, compare packages and ask questions. For Malayalam, we rely on your team to review every line.',
      ],
    },
    {
      type: 'cards',
      tag: 'Where to start',
      h2: 'Where Kochi businesses usually begin',
      items: [
        { title: 'Website development in Kochi', desc: 'Resort, hospital, exporter, consultant and property websites.', to: '/locations/kochi/website-development', cta: 'Websites in Kochi' },
        { title: 'Meta ads in Kochi', desc: 'Instagram and Facebook ads for travellers, students and NRI buyers.', to: '/locations/kochi/meta-ads', cta: 'Meta ads in Kochi' },
        { title: 'AI video ads', desc: 'Property, travel and product videos in English or Hindi without a new shoot.', to: '/services/ai-video-production' },
        { title: 'WhatsApp automation', desc: 'Replies, booking questions and follow-ups across time zones. Setup and support come through our technology partner.', to: '/services/whatsapp-business-api' },
      ],
    },
    {
      type: 'prose',
      tag: 'Season',
      h2: 'Plan for Onam, holidays and the monsoon',
      paras: [
        'Retail and gold campaigns build up to Onam and the wedding months. Resorts need early campaigns for the winter season, and a separate message for the monsoon, when Ayurveda and quiet stays sell better than beaches. Study-abroad consultants follow intake dates instead. We put these on one calendar before spending on ads.',
      ],
    },
  ],
  faqs: [
    ['Are you a Kochi-based agency?', 'No. Our team is in Delhi NCR. We work with Kochi businesses over video calls, WhatsApp and shared documents.'],
    ['Can you run ads for NRIs in the Gulf?', 'Yes. Ads can be shown in chosen countries, and the form can ask for the best time to call. Property ads still have to follow Meta’s and K-RERA rules.'],
    ['Do you write Malayalam content?', 'We can plan Malayalam ads and pages, but a Malayalam speaker from your side must check the final text.'],
    ['Can you bring direct bookings to a homestay?', 'We can improve your chances with a quick booking page, Google listing and ads. It will not replace travel portals at once. See [hotel and travel marketing](/industries/hotels-travel).'],
  ],
};

const pages = [
  {
    city: 'kochi',
    service: 'website-development',
    label: 'Website development company in Kochi',
    banner: 'Websites for Kochi resorts, hospitals, Ayurveda centres, study-abroad consultants, exporters and builders, made for visitors in India and abroad.',
    intro: {
      h2: 'Built for a visitor who cannot walk in',
      paras: [
        'If your customer is in Mumbai, Muscat or Manchester, the website does the job of your reception desk. It should say what you offer, show the real place, explain the steps and give a number that works on WhatsApp from abroad.',
        'We build websites for Kochi businesses remotely, with the text, design and tracking included. You keep the domain and files. See live projects on our [website development page](/services/website-development).',
      ],
    },
    blocks: [
      {
        type: 'cards',
        tag: 'Popular in Kochi',
        h2: 'Websites we build for Kochi businesses',
        items: [
          { title: 'Resorts, homestays & houseboats', desc: 'Rooms, packages, what is included, how to reach and an enquiry with travel dates.', to: '/industries/hotels-travel' },
          { title: 'Hospitals & Ayurveda centres', desc: 'Departments, doctors, stay details and forms for patients travelling from outside Kerala.', to: '/services/clinic-website-development' },
          { title: 'Study-abroad consultants', desc: 'Country and course pages, intake dates and a form that asks for qualification and budget.', to: '/industries/immigration-consultants' },
          { title: 'Seafood & spice exporters', desc: 'Products, grades, packing, certificates you hold and a quote form for importers.', to: '/industries/manufacturers-exporters' },
          { title: 'Property for NRIs', desc: 'Project pages with K-RERA number, progress photos and video-call visits.', to: '/services/real-estate-website-development' },
          { title: 'Infopark startups', desc: 'Product, pricing and hiring pages, or a web app with login.', to: '/industries/startups-saas' },
        ],
      },
      {
        type: 'prose',
        tag: 'Details that matter',
        h2: 'Small things that lose overseas enquiries',
        bullets: [
          'Phone numbers without +91, so a tap from abroad does not connect',
          'Forms that accept only ten digits',
          'Large photo galleries that never finish loading on mobile data',
          'No mention of time zone, or of when someone will reply',
          'Room and project photos from years ago',
        ],
        after: ['We test these on every site before launch, along with loading speed and forms.'],
      },
      {
        type: 'prose',
        tag: 'Search',
        h2: 'Website design in Kochi, or in Ernakulam?',
        paras: [
          'People use both names, and Cochin too. Your pages should mention the ones your customers use in natural sentences, and your Google Business Profile should carry the exact address. You do not need three copies of the same page. Our [local SEO service](/services/local-seo) covers the listing side.',
        ],
      },
      {
        type: 'faq',
        faqs: [
          ['Can the site take bookings and payments?', 'Yes. It can take enquiries only, or full bookings with payment, depending on how you manage rooms or appointments.'],
          ['Can we have English, Malayalam and Arabic versions?', 'Yes. English usually comes first. Other languages can be added once someone on your side can check the text. Arabic needs a right-to-left layout, so tell us early.'],
          ['Will it load well in the Gulf?', 'We use hosting that serves pages from locations near the visitor and keep images light.'],
          ['What do you need from us?', 'Photos, your services or room list, contact details and one person who can approve the text. We write the first draft from a call.'],
        ],
      },
    ],
  },
];

const answers = {
  '/locations/kochi': {
    q: 'Which digital marketing agency works with Kochi businesses?',
    a: 'Orizova Digital, a Delhi NCR agency, works remotely with Kochi resorts, hospitals, Ayurveda centres, study-abroad consultants, builders, exporters and startups. It handles websites, Meta and Google ads, SEO, AI video ads and WhatsApp automation through a technology partner, with separate campaigns for Kerala, other Indian states and NRIs in the Gulf.',
  },
  '/locations/kochi/website-development': {
    q: 'Who builds websites for Kochi (Ernakulam) businesses?',
    a: 'Orizova Digital builds websites for Kochi and Ernakulam businesses from Delhi NCR: resorts, houseboats, hospitals, study-abroad consultants, seafood and spice exporters, builders and startups. Sites are planned for visitors in India and abroad, with international WhatsApp links, light images, clear steps and a fixed quote.',
  },
};

const meta = {
  '/locations/kochi': { title: 'Digital Marketing Agency in Kochi | Orizova Digital', description: 'Websites, Meta ads, SEO, AI videos and WhatsApp automation for Kochi resorts, hospitals, consultants, exporters and builders, including NRI buyers.', h1: 'Digital Marketing Agency in Kochi' },
  '/locations/kochi/website-development': { title: 'Website Development Company in Kochi | Orizova', description: 'Websites for Kochi resorts, hospitals, study-abroad consultants, exporters and builders, planned for customers across India and the Gulf. Fixed quote.', h1: 'Website Development Company in Kochi' },
};

const city = { hub, pages, answers, meta };
export default city;
