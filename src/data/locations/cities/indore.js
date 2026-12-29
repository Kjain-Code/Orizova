// Indore: city hub + website development (original copy, Dec 2026).
// Remote work from Delhi NCR: no local office, clients or results claimed.
const hub = {
  slug: 'indore',
  city: 'Indore',
  region: 'Madhya Pradesh',
  tagline: 'Websites, Meta ads, SEO, AI videos and WhatsApp automation for Indore food brands, garment sellers, coaching institutes, real-estate projects, clinics and Pithampur suppliers',
  intro:
    'Indore is the shopping, study and treatment city for much of western Madhya Pradesh. Students come to Bhawarkua, families travel in from Dewas, Ujjain and Dhar for a hospital or a wedding purchase, and namkeen and snack brands ship from here to the whole country. Orizova Digital works with Indore businesses remotely so those people find you before they set off.',
  areas: ['Vijay Nagar & Scheme 54', 'Palasia & MG Road', 'Bhawarkua', 'Rajwada & Sarafa', 'Super Corridor', 'AB Road & Bypass', 'Rau', 'Pithampur industrial area', 'Dewas Naka'],
  industries: ['Namkeen, snacks & food brands', 'Garments & retail', 'Coaching institutes & hostels', 'Real estate', 'Hospitals & clinics', 'Auto, pharma & engineering suppliers', 'Restaurants & cafes', 'IT & service firms'],
  focus:
    'Because so many customers come from outside the city, we plan ads and search for a wider ring, not only Indore. A clinic in Vijay Nagar may need to be seen in Ujjain and Khargone; a coaching institute may need parents in Khandwa. The website then has to answer their practical questions: distance, timings, stay and fees process.',
  sections: [
    {
      type: 'prose',
      tag: 'The Indore market',
      h2: 'Customers travel in, so the first visit is online',
      paras: [
        'Someone driving two hours to Indore will check you twice. They look at photos, read reviews, message on WhatsApp and only then decide. Businesses that reply late or show old information lose that trip to the next name on the list.',
        'The second pattern is outward. Snack, garment and pharma businesses here already sell across India through dealers. A direct online store or a proper dealer enquiry page lets them reach towns where they have no distributor yet.',
      ],
    },
    {
      type: 'cards',
      tag: 'Where to start',
      h2: 'Good first projects for Indore businesses',
      items: [
        { title: 'Website development in Indore', desc: 'Food brand stores, institute, clinic, project and supplier websites.', to: '/locations/indore/website-development', cta: 'Websites in Indore' },
        { title: 'Meta ads in Indore', desc: 'Facebook and Instagram ads for the city and the districts around it.', to: '/locations/indore/meta-ads', cta: 'Meta ads in Indore' },
        { title: 'AI video ads', desc: 'Hindi presenter and product videos for food, property and education.', to: '/services/ai-video-production' },
        { title: 'WhatsApp automation', desc: 'COD confirmation, order updates and enquiry replies. Setup and support come through our technology partner.', to: '/services/whatsapp-shopify-automation' },
      ],
    },
    {
      type: 'prose',
      tag: 'Language',
      h2: 'Hindi first, English where it helps',
      paras: [
        'Most local ads do better in simple Hindi. English is useful for IT companies, export suppliers and some premium brands. We often keep service names in English and explain everything else in Hindi, because that is how people in Indore actually type and talk.',
      ],
    },
  ],
  faqs: [
    ['Do you have an Indore office?', 'No, we work from Delhi NCR. Meetings happen on video calls, and day-to-day updates are on WhatsApp.'],
    ['Can ads reach Ujjain, Dewas and Dhar as well?', 'Yes. We can choose districts or a distance around your location, and keep separate budgets so you see which area brings enquiries.'],
    ['Can you help a namkeen or snack brand sell online?', 'Yes: an online store, product videos, ads and order messages on WhatsApp. Start with [website development in Indore](/locations/indore/website-development).'],
    ['What should a new business do first?', 'Set up the Google Business Profile, a small website and a WhatsApp number that someone answers. Add ads when those three work. Our [Google Business Profile guide](/blog/google-business-profile-guide) covers the first step.'],
  ],
};

const pages = [
  {
    city: 'indore',
    service: 'website-development',
    label: 'Website development company in Indore',
    banner: 'Websites for Indore food brands, coaching institutes, hospitals, property projects, garment sellers and Pithampur suppliers, in Hindi or English, with WhatsApp enquiries built in.',
    intro: {
      h2: 'Answer the out-of-town customer before they call',
      paras: [
        'A parent in Khandwa choosing a coaching institute and a patient in Dhar choosing a hospital ask the same things: where is it, who will I meet, how long will it take and what should I bring. A good Indore website answers those on the first screen instead of hiding them behind a contact form.',
        'We plan, write, design and build the site remotely, and you approve each stage. The technology choices and handover checklist are on our main [website development page](/services/website-development).',
      ],
    },
    blocks: [
      {
        type: 'cards',
        tag: 'Popular in Indore',
        h2: 'Websites we build for Indore businesses',
        items: [
          { title: 'Namkeen & food brand stores', desc: 'Packs, shelf life, bulk and gifting options, shipping by pin code and repeat orders.', to: '/services/ecommerce-solutions' },
          { title: 'Coaching institutes & hostels', desc: 'Courses, batches, faculty, hostel details and a counselling form.', to: '/industries/education' },
          { title: 'Hospitals & clinics', desc: 'Departments, doctors, OPD timings and directions from the bypass and the railway station.', to: '/services/clinic-website-development' },
          { title: 'Real-estate projects', desc: 'Plots and flats on Super Corridor and AB Road with MP RERA number, layout and site-visit booking.', to: '/services/real-estate-website-development' },
          { title: 'Pithampur suppliers', desc: 'Process, machines, tolerances and certificates for auto, pharma and packaging buyers.', to: '/industries/manufacturers-exporters' },
          { title: 'Garment & wedding stores', desc: 'Collections, trial appointments and WhatsApp video-call shopping.', to: '/industries/retail-showrooms' },
        ],
      },
      {
        type: 'prose',
        tag: 'Page plan',
        h2: 'Five pages most Indore businesses need first',
        bullets: [
          '**Home**: what you do, for whom, and one clear button',
          '**Main service or product**: one page each for the two or three things that earn the most',
          '**Reach us**: map, parking, nearest landmark and how to come from Ujjain or Dewas',
          '**Proof**: real photos, certificates and reviews you can show',
          '**Questions**: the ten things people ask on the phone every day',
        ],
        after: ['More pages can follow once these bring enquiries. That is cheaper than launching thirty pages nobody reads.'],
      },
      {
        type: 'prose',
        tag: 'Cost',
        h2: 'What decides the cost of a website in Indore',
        paras: [
          'The city matters less than the work. Online payment, Hindi and English versions, product count and who writes the text change the quote most. Our [website cost guide](/blog/website-development-cost-india) lists published market ranges, and we send a fixed quote after a short call.',
        ],
      },
      {
        type: 'faq',
        faqs: [
          ['Do you make Hindi websites?', 'Yes. We can build the site in Hindi, English or both, with a language switch.'],
          ['Can customers order from the website and pay by COD?', 'Yes. We set up UPI, cards and COD, and can link order confirmation on WhatsApp through our technology partner.'],
          ['Can you improve our existing website instead of making a new one?', 'Often, yes. We check speed, content and code first and tell you honestly if a repair is enough.'],
          ['Do you also run ads after launch?', 'Yes. See [Meta ads in Indore](/locations/indore/meta-ads) and [Google Ads](/services/google-ads).'],
        ],
      },
    ],
  },
];

const answers = {
  '/locations/indore': {
    q: 'Which digital marketing agency can help an Indore business?',
    a: 'Orizova Digital works with Indore businesses remotely from Delhi NCR. It builds websites and online stores, runs Meta and Google ads across Indore and nearby districts such as Ujjain, Dewas and Dhar, improves Google rankings, makes AI video ads in Hindi and helps set up WhatsApp automation through a technology partner.',
  },
  '/locations/indore/website-development': {
    q: 'Who makes websites for Indore businesses?',
    a: 'Orizova Digital makes websites for Indore food brands, coaching institutes, hospitals, real-estate projects, garment stores and Pithampur suppliers. The work is done remotely from Delhi NCR in Hindi or English. Each site has clear directions for out-of-town visitors, WhatsApp enquiries, basic SEO and a fixed quote agreed before work begins.',
  },
};

const meta = {
  '/locations/indore': { title: 'Digital Marketing Agency in Indore | Orizova Digital', description: 'Websites, Meta ads, SEO, AI videos and WhatsApp automation for Indore food brands, institutes, clinics, property projects and suppliers.', h1: 'Digital Marketing Agency in Indore' },
  '/locations/indore/website-development': { title: 'Website Development Company in Indore | Orizova', description: 'Hindi and English websites for Indore food brands, coaching institutes, hospitals, property projects and suppliers. WhatsApp-ready, with a fixed quote.', h1: 'Website Development Company in Indore' },
};

const city = { hub, pages, answers, meta };
export default city;
