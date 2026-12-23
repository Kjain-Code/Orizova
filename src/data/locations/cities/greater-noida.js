// Greater Noida & Greater Noida West: hub + city × service pages.
const hub = {
  slug: 'greater-noida',
  city: 'Greater Noida',
  region: 'Gautam Buddh Nagar, Uttar Pradesh',
  tagline: 'Websites, SEO & ads for Greater Noida and Greater Noida West — colleges in Knowledge Park, societies in Gaur City, industries in Ecotech and Kasna',
  intro:
    "Greater Noida is three markets in one: a large education hub around Knowledge Park with universities, colleges and hostels; huge residential townships in Greater Noida West (Noida Extension) where new families need everything nearby; and industrial zones in Ecotech, Kasna and Surajpur. With the Noida International Airport coming up at Jewar and the Yamuna Expressway corridor developing, competition for attention is growing. Orizova Digital helps Greater Noida businesses get found and chosen online.",
  areas: ['Greater Noida West (Noida Extension)', 'Gaur City', 'Knowledge Park', 'Pari Chowk', 'Alpha & Beta sectors', 'Gamma & Delta sectors', 'Omicron', 'Ecotech', 'Kasna & Surajpur', 'Yamuna Expressway'],
  industries: ['Colleges & coaching', 'Schools & play schools', 'Clinics & hospitals', 'Real estate', 'Restaurants & cafes', 'Manufacturers'],
  focus:
    'In Greater Noida West, the opportunity is local: thousands of families searching for nearby schools, clinics, gyms and restaurants. Around Knowledge Park, it is students and parents comparing institutions. We plan campaigns around those two audiences, plus B2B visibility for industrial units.',
  sections: [
    {
      type: 'prose',
      tag: 'The Greater Noida market',
      h2: 'Students, new families and factories',
      paras: [
        'Greater Noida West has grown into one of NCR’s largest residential areas in a short time. Many residents are new to the area and rely on Google Maps, society WhatsApp groups and Instagram to find a dentist, a play school, a salon or a tiffin service. A business that shows up with good reviews and a clear website can become the default choice for an entire society.',
        'Knowledge Park and the surrounding sectors attract students from across India. Colleges, coaching institutes, PG and hostel operators, cafes and service businesses compete for them, often in short admission windows. Industrial units in Ecotech, Kasna and Surajpur, meanwhile, need B2B buyers to find them online.',
      ],
    },
    {
      type: 'cards',
      tag: 'Where to start',
      h2: 'Popular starting points in Greater Noida',
      items: [
        { title: 'Website development in Greater Noida', desc: 'College, school, clinic and local business websites.', to: '/locations/greater-noida/website-development', cta: 'Websites in Greater Noida' },
        { title: 'SEO in Greater Noida', desc: 'Google Maps for Greater Noida West and Knowledge Park.', to: '/locations/greater-noida/seo', cta: 'SEO in Greater Noida' },
        { title: 'Education marketing', desc: 'Admission campaigns for colleges and coaching.', to: '/industries/education' },
        { title: 'Noida', desc: 'See our Noida page for the rest of the district.', to: '/locations/noida' },
      ],
    },
  ],
  faqs: [
    ['Do you work with businesses in Greater Noida West?', 'Yes. Our team is based in Delhi NCR and works with businesses in Greater Noida, Greater Noida West and along the Yamuna Expressway.'],
    ['Can you help a college or institute with admissions?', 'Yes — program pages, Google search campaigns, Meta lead forms with qualifying questions and quick counsellor follow-up. See [education marketing](/industries/education).'],
    ['Can ads target specific societies?', 'Ads can target a radius around a society or cluster of societies, which works well for local businesses in Greater Noida West.'],
    ['Do you work with industrial units in Ecotech and Kasna?', 'Yes — capability websites, product SEO and B2B search ads. See [manufacturers](/industries/manufacturers-exporters).'],
  ],
};

const pages = [
  {
    city: 'greater-noida',
    service: 'website-development',
    label: 'Website development company in Greater Noida',
    banner: 'Websites for Greater Noida colleges, schools, clinics, restaurants, real-estate projects and industrial units — fast, clear and built for enquiries.',
    intro: {
      h2: 'Websites for Greater Noida’s new and growing businesses',
      paras: [
        'Many Greater Noida businesses are new — opened to serve a society that did not exist a few years ago, or a campus that keeps expanding. They need a website quickly, but one that looks established and works well on phones, since most of their customers will find them on mobile.',
        'We build focused websites that do that well: clear services, location and timings, real photos, and booking or enquiry options that reach you on WhatsApp — all set up for Google from the start.',
        'A new business rarely needs a big site on day one. Our [business website service](/services/website-development) explains what to launch first and what can wait.',
      ],
    },
    blocks: [
      {
        type: 'cards',
        tag: 'Popular in Greater Noida',
        h2: 'Websites we build here',
        items: [
          { title: 'College & institute websites', desc: 'Programs, eligibility, fees enquiries, placements you can verify and admission forms.', to: '/industries/education' },
          { title: 'School & play school websites', desc: 'Admissions, curriculum, transport routes by society and photo galleries.', to: '/industries/education' },
          { title: 'Clinic & dental websites', desc: 'Doctors, treatments, timings and appointment requests.', to: '/industries/dental-clinics' },
          { title: 'Restaurant & cafe websites', desc: 'Menus, order links and party bookings near Gaur City and Knowledge Park.', to: '/industries/restaurants-cafes' },
          { title: 'Real-estate websites', desc: 'Project and resale pages for Greater Noida West and the Expressway.', to: '/industries/real-estate' },
          { title: 'Industrial websites', desc: 'Capability and product pages for Ecotech and Kasna units.', to: '/industries/manufacturers-exporters' },
        ],
      },
      {
        type: 'prose',
        tag: 'Local details',
        h2: 'What to include for Greater Noida customers',
        bullets: [
          'The societies and sectors you serve — Gaur City, Ek Murti, Techzone, Alpha, Beta and so on',
          'Landmarks that help people find you, such as Pari Chowk or Gaur Chowk',
          'Transport, delivery or home-visit coverage if you offer it',
          'Admission dates and batch timings for education businesses',
          'Genuine reviews from local customers',
        ],
      },
      {
        type: 'process',
        h2: 'From call to launch',
        steps: [
          { title: 'Call', desc: 'Your business, customers and goals.' },
          { title: 'Plan', desc: 'Pages and the searches they target.' },
          { title: 'Design', desc: 'Homepage for your approval.' },
          { title: 'Build', desc: 'Forms, WhatsApp, Maps and tracking.' },
          { title: 'Launch', desc: 'Live and in your name.' },
        ],
      },
      {
        type: 'faq',
        faqs: [
          ['How fast can a new business get a website?', 'A focused website can go live within a few weeks once content and photos are ready.'],
          ['What does it cost?', 'We send a fixed quote after a short call. See our [website cost guide](/blog/website-cost-in-delhi-ncr).'],
          ['Can I update it myself?', 'Yes, or we can handle updates on a monthly plan.'],
          ['Do you also do SEO?', 'Yes — see [SEO in Greater Noida](/locations/greater-noida/seo).'],
        ],
      },
    ],
  },
  {
    city: 'greater-noida',
    service: 'seo',
    label: 'SEO company in Greater Noida',
    banner: 'Google Maps visibility and local SEO for Greater Noida and Greater Noida West businesses, plus admission-season SEO for education.',
    intro: {
      h2: 'Become the default choice for nearby societies',
      paras: [
        'In Greater Noida West, a single society can house thousands of families — and most of them search on their phones for services nearby. Showing up in the map pack for those searches, with good reviews, is the most valuable marketing a local business can have.',
        'We optimise your Google Business Profile, build a steady review routine, create pages for the sectors and societies you serve, and track rankings across the area every month.',
      ],
    },
    blocks: [
      {
        type: 'prose',
        tag: 'What we do',
        h2: 'SEO services in Greater Noida',
        bullets: [
          'Google Business Profile optimisation and posts',
          'Genuine review routines',
          'Society- and sector-level content where you genuinely serve those areas',
          'Program and course SEO for colleges and institutes',
          'Technical SEO and structured data',
          'Monthly ranking and enquiry reports',
        ],
      },
      {
        type: 'cards',
        tag: 'Industries',
        h2: 'Greater Noida businesses we often help',
        items: [
          { title: 'Education', desc: 'Programs and courses that rank before admissions.', to: '/industries/education' },
          { title: 'Clinics', desc: 'Maps visibility for doctors and dentists.', to: '/industries/dental-clinics' },
          { title: 'Restaurants', desc: 'Evening and weekend searches near societies.', to: '/industries/restaurants-cafes' },
          { title: 'Salons & fitness', desc: 'Appointment-based local businesses.', to: '/industries/salons-beauty' },
        ],
      },
      { type: "prose", tag: "Greater Noida specifics", h2: "Two names, many societies", paras: ["People search for the same area as ‘Greater Noida West’ and ‘Noida Extension’, and often by society name or chowk — Gaur City, Ek Murti, Techzone. Your Google profile, website and listings should use the names your customers actually use, consistently.", "Around Knowledge Park, searches are dominated by students: colleges, PGs, coaching, food and services. Content should answer student questions — distance from campus, facilities, fees enquiries — rather than generic promotional text."], bullets: ["**Greater Noida West / Noida Extension** — societies, schools, clinics, restaurants", "**Knowledge Park & Pari Chowk** — colleges, PGs, coaching and student services", "**Alpha, Beta, Gamma & Omicron sectors** — residential and local businesses", "**Ecotech, Kasna & Surajpur** — industrial units"] },
      {
        type: 'faq',
        faqs: [
          ['Is Greater Noida West treated as Noida or Greater Noida by Google?', 'Searchers use both "Noida Extension" and "Greater Noida West". We make sure your profile and pages mention both names naturally.'],
          ['How soon will I rank?', 'Profile and review work often shows within weeks; stable positions take a few months.'],
          ['Do you guarantee rankings?', 'No — we guarantee consistent work and transparent reporting.'],
          ['Do you cover Noida too?', 'Yes — see [SEO in Noida](/locations/noida/seo).'],
        ],
      },
    ],
  },
];

const answers = {
  '/locations/greater-noida': {
    q: 'Which digital marketing agency works with Greater Noida businesses?',
    a: 'Orizova Digital works with Greater Noida and Greater Noida West businesses — colleges and coaching institutes around Knowledge Park, schools, clinics, restaurants and salons serving societies like Gaur City, real-estate projects and industrial units in Ecotech and Kasna — with websites, Google Maps optimisation, admission campaigns and local ads.',
  },
  '/locations/greater-noida/website-development': {
    q: 'Who builds websites in Greater Noida?',
    a: 'Orizova Digital builds websites for Greater Noida colleges, schools, play schools, clinics, restaurants, real-estate projects and industrial units. Sites show services, location and the societies or sectors served, with WhatsApp enquiries and admission or appointment forms, and are set up for Google from launch.',
  },
  '/locations/greater-noida/seo': {
    q: 'How can a Greater Noida West business rank on Google Maps?',
    a: 'A Greater Noida West business ranks on Google Maps by optimising its Google Business Profile, collecting genuine reviews regularly and having website content that names the societies and sectors it serves, including both "Greater Noida West" and "Noida Extension". Orizova Digital does this local SEO work and tracks rankings monthly.',
  },
};

const meta = {
  '/locations/greater-noida': { title: 'Digital Marketing Agency in Greater Noida | Orizova', description: 'Websites, Google Maps and ads for Greater Noida & Greater Noida West colleges, schools, clinics, restaurants, builders and industrial units.', h1: 'Digital Marketing Agency in Greater Noida' },
  '/locations/greater-noida/website-development': { title: 'Website Development in Greater Noida | Orizova Digital', description: 'Websites for Greater Noida colleges, schools, clinics, restaurants, real-estate projects and industrial units — fast, clear and SEO-ready.', h1: 'Website Development Company in Greater Noida' },
  '/locations/greater-noida/seo': { title: 'SEO Company in Greater Noida & Noida Extension', description: 'Local SEO for Greater Noida and Greater Noida West: Google Maps, reviews and society-level content, plus admission-season SEO for education.', h1: 'SEO Company in Greater Noida' },
};

const city = { hub, pages, answers, meta };
export default city;
