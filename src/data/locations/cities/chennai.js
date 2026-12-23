// Chennai: city hub + website development + SEO (original copy, Dec 2026).
// Honest positioning: Orizova Digital is based in Delhi NCR and works with
// Chennai businesses remotely — no local office, clients or results claimed.
const hub = {
  slug: 'chennai',
  city: 'Chennai',
  region: 'Tamil Nadu',
  tagline: 'Websites, SEO and ads for Chennai SaaS and IT firms on OMR, auto and electronics suppliers, hospitals and clinics, institutes, real estate and T. Nagar retail',
  intro:
    'Chennai is one of India’s most B2B-heavy cities: SaaS and IT companies along OMR, an automotive and electronics manufacturing belt from Guindy and Ambattur out to Sriperumbudur and Oragadam, and a healthcare sector that draws patients from across India and abroad. Alongside them sit institutes, real-estate projects and the retail streets of T. Nagar. Orizova Digital works remotely with Chennai businesses on websites, SEO and Google and Meta campaigns — built for buyers who read carefully before they enquire.',
  areas: ['OMR (Perungudi, Sholinganallur, Siruseri)', 'Guindy & Velachery', 'T. Nagar & Nungambakkam', 'Anna Nagar', 'Adyar & Besant Nagar', 'Mylapore', 'Porur', 'Ambattur', 'Sriperumbudur & Oragadam'],
  industries: ['SaaS & IT services', 'Auto & electronics suppliers', 'Hospitals, clinics & diagnostics', 'Colleges & coaching', 'Real estate', 'Textiles, silk & jewellery retail', 'Manufacturers & exporters'],
  focus:
    'For Chennai SaaS companies and manufacturers we focus on credibility and B2B demand — product, capability and comparison pages. For hospitals, clinics and retail we focus on Google Maps, reviews and campaigns in English and Tamil that bring calls and WhatsApp enquiries.',
  sections: [
    {
      type: 'prose',
      tag: 'The Chennai market',
      h2: 'Engineers, buyers and patients who read before they enquire',
      paras: [
        'Chennai’s SaaS and IT companies sell to customers worldwide, and the auto and electronics suppliers around Sriperumbudur, Oragadam and Ambattur sell to procurement teams who shortlist vendors online. Both are judged on detail: clear product information, proof of capability and a website that works fast and looks current.',
        'Healthcare is equally information-driven. Patients and families — many travelling to Chennai for treatment — compare doctors, procedures and hospitals before they call. Clinics, diagnostic centres and specialists that explain treatments clearly and show up on Google Maps get the enquiry.',
      ],
    },
    {
      type: 'cards',
      tag: 'Where to start',
      h2: 'Popular starting points in Chennai',
      items: [
        { title: 'Website development in Chennai', desc: 'SaaS, manufacturer, hospital, institute and retail websites.', to: '/locations/chennai/website-development', cta: 'Websites in Chennai' },
        { title: 'SEO in Chennai', desc: 'B2B, healthcare and local SEO.', to: '/locations/chennai/seo', cta: 'SEO company in Chennai' },
        { title: 'Startups & SaaS', desc: 'Positioning, demand generation and content.', to: '/industries/startups-saas' },
        { title: 'Clinics & hospitals', desc: 'Treatment pages, doctors and appointments.', to: '/industries/clinics' },
      ],
    },
    {
      type: 'prose',
      tag: 'Language',
      h2: 'English for B2B, Tamil where it matters',
      paras: [
        'B2B buyers, SaaS customers and medical-tourism patients expect English. Local consumers — families choosing a clinic, a school or a showroom — often respond better to Tamil ads and WhatsApp replies. We plan the language per audience; Tamil copy is reviewed with you before anything goes live.',
      ],
    },
  ],
  faqs: [
    ['Do you have an office in Chennai?', 'No. Our team is based in Delhi NCR and works with Chennai businesses over video calls, WhatsApp and shared project boards, with the same process and fixed quotes as our other clients.'],
    ['Can you build a website for an auto or electronics supplier?', 'Yes — capabilities, processes, certifications you hold, part ranges and RFQ forms. See [manufacturers](/industries/manufacturers-exporters).'],
    ['Do you work with hospitals and clinics?', 'Yes — doctor profiles, treatment pages, appointment booking and Google Maps. See [clinic website development](/services/clinic-website-development).'],
    ['Do you run ads in Tamil?', 'Yes, where the audience is local — you review and approve every Tamil creative before launch. See [Meta Ads](/services/meta-ads).'],
  ],
};

const pages = [
  {
    city: 'chennai',
    service: 'website-development',
    label: 'Website development company in Chennai',
    banner: 'SaaS and IT websites, auto and electronics supplier sites, hospital and clinic websites, institute and retail websites for Chennai — fast, accessible and built to bring enquiries.',
    intro: {
      h2: 'Websites for buyers who compare before they call',
      paras: [
        'A Chennai website might be read by a SaaS buyer in another country, a vendor-development engineer at an automaker, a parent choosing a college or a patient choosing a specialist. Each needs different detail, in a clear order, on a phone.',
        'We start with who your buyer is and what convinces them, then build a fast, well-structured website around it — with analytics, enquiry tracking and SEO in place before launch.',
        'If the site has to connect to a dealer portal or an app, we plan both together with our [app development team](/services/app-development). For the website itself, read [how we build and hand over websites](/services/website-development).',
      ],
    },
    blocks: [
      {
        type: 'cards',
        tag: 'Popular in Chennai',
        h2: 'Websites we build for Chennai businesses',
        items: [
          { title: 'SaaS & IT services websites', desc: 'Product, features, pricing, case studies and demo booking.', to: '/industries/startups-saas' },
          { title: 'Auto & electronics supplier sites', desc: 'Capabilities, processes, quality and RFQ forms.', to: '/industries/manufacturers-exporters' },
          { title: 'Hospital & clinic websites', desc: 'Doctors, treatments, timings and appointment booking.', to: '/services/clinic-website-development' },
          { title: 'College & coaching websites', desc: 'Courses, admissions and verifiable outcomes.', to: '/industries/education' },
          { title: 'Real-estate project websites', desc: 'Project pages with TNRERA details and site visits.', to: '/industries/real-estate' },
          { title: 'Silk, jewellery & retail sites', desc: 'Collections, store locations and WhatsApp enquiries.', to: '/industries/retail-showrooms' },
        ],
      },
      {
        type: 'prose',
        tag: 'Chennai areas',
        h2: 'Website development across Chennai',
        bullets: [
          '**OMR — Perungudi, Sholinganallur, Siruseri** — SaaS, IT services and startups',
          '**Guindy, Ambattur, Sriperumbudur & Oragadam** — auto, electronics and engineering suppliers',
          '**T. Nagar & Nungambakkam** — silk, jewellery and retail showrooms, offices',
          '**Anna Nagar, Adyar, Mylapore & Velachery** — clinics, schools, coaching and local services',
          '**Porur & western suburbs** — hospitals, real estate and growing retail',
        ],
      },
      {
        type: 'prose',
        tag: 'What B2B buyers check',
        h2: 'What a Chennai B2B website needs',
        bullets: [
          'Clear product or service pages a buyer can forward to their team',
          'Capability proof: processes, capacity, tools, and the certifications you actually hold',
          'Case studies and client work shown only with permission',
          'An enquiry or RFQ form that asks the right questions, plus WhatsApp and phone',
          'Fast, accessible pages and clean code your in-house team can take over',
        ],
      },
      {
        type: 'process',
        h2: 'Our process',
        steps: [
          { title: 'Discovery call', desc: 'Buyers, goals and success metrics.' },
          { title: 'Structure & copy', desc: 'Sitemap and messaging.' },
          { title: 'Design', desc: 'Key templates approved.' },
          { title: 'Development', desc: 'Fast build, tracking and SEO.' },
          { title: 'Launch & iterate', desc: 'Handover, then measure and improve.' },
        ],
      },
      {
        type: 'prose',
        tag: 'Cost',
        h2: 'Website development cost in Chennai',
        paras: [
          'A focused clinic website, a 25-page supplier site and a SaaS site with a documentation hub are priced very differently. We send a fixed, itemised quote after discovery and can phase larger builds. For typical market ranges, see our [website development cost guide](/blog/website-development-cost-india).',
        ],
      },
      {
        type: 'faq',
        faqs: [
          ['Do you work with Chennai clients remotely?', 'Yes. Discovery, reviews and training happen over video calls and WhatsApp; you approve every stage.'],
          ['Can you work with our in-house developers?', 'Yes — we can collaborate or hand over a documented codebase.'],
          ['Can the website be in Tamil?', 'Yes, fully or partly. B2B sites usually stay in English with Tamil used for local campaigns.'],
          ['Do you also do SEO?', 'Yes — see [SEO in Chennai](/locations/chennai/seo).'],
        ],
      },
    ],
  },
  {
    city: 'chennai',
    service: 'seo',
    label: 'SEO company in Chennai',
    banner: 'B2B and SaaS SEO for Chennai tech companies and manufacturers, healthcare SEO for hospitals and clinics, and local SEO for institutes, retail and real estate.',
    intro: {
      h2: 'SEO built around how your buyers search',
      paras: [
        'A SaaS company on OMR needs topic clusters, comparison and integration pages; an electronics supplier needs product and capability pages that procurement teams find; a hospital needs treatment and doctor pages that answer patient questions; a T. Nagar showroom needs Google Maps and reviews.',
        'We find the searches that bring revenue for your business, fix what holds the site back technically, and build a monthly plan with reporting tied to enquiries.',
      ],
    },
    blocks: [
      {
        type: 'prose',
        tag: 'What we do',
        h2: 'Our SEO services in Chennai',
        bullets: [
          'Technical SEO: speed, indexing, structured data and site architecture',
          'Content strategy and topic clusters for SaaS and IT',
          'Product and capability SEO for manufacturers',
          'Treatment, doctor and location pages for healthcare (no misleading medical claims)',
          'Google Business Profile and an honest review process for local businesses',
          'Monthly reporting tied to leads',
        ],
      },
      {
        type: 'cards',
        tag: 'Industries',
        h2: 'Chennai businesses we often help',
        items: [
          { title: 'SaaS & IT', desc: 'Content and technical SEO.', to: '/industries/startups-saas' },
          { title: 'Manufacturers', desc: 'Product and capability rankings.', to: '/industries/manufacturers-exporters' },
          { title: 'Clinics & hospitals', desc: 'Treatment pages and Maps.', to: '/industries/clinics' },
          { title: 'Education', desc: 'Course pages that rank.', to: '/industries/education' },
        ],
      },
      {
        type: 'prose',
        tag: 'Chennai specifics',
        h2: 'Neighbourhood search and the OMR corridor',
        paras: [
          'Chennai’s local searches are strongly neighbourhood-based — Anna Nagar, Adyar, Velachery, T. Nagar, Porur, Tambaram. A clinic, school or salon should target the areas it genuinely serves, with a Google Business Profile and pages that match.',
          'The OMR corridor and the industrial belt to the west are a different game: there SEO is about content and product pages that rank for what buyers type, nationally and internationally, not Google Maps.',
        ],
      },
      {
        type: 'faq',
        faqs: [
          ['How long does SEO take?', 'Local improvements can show in weeks; competitive B2B and healthcare searches usually take several months.'],
          ['Do you guarantee rankings?', 'No. We guarantee consistent work and transparent reporting.'],
          ['What does SEO cost?', 'It depends on competition and scope. See our [SEO cost guide](/blog/seo-cost-india); you get a fixed monthly scope after an audit.'],
          ['Do you run ads?', 'Yes — [Google Ads](/services/google-ads) and [Meta Ads](/services/meta-ads).'],
        ],
      },
    ],
  },
];

const answers = {
  '/locations/chennai': {
    q: 'Which digital marketing agency works with Chennai businesses?',
    a: 'Orizova Digital, a Delhi NCR-based agency, works remotely with Chennai businesses on websites, SEO and Google and Meta ads — SaaS and IT companies on OMR, auto and electronics suppliers around Guindy, Ambattur and Sriperumbudur, hospitals and clinics, colleges, real-estate projects and T. Nagar retail, with English or Tamil campaigns.',
  },
  '/locations/chennai/website-development': {
    q: 'Who builds websites for Chennai companies?',
    a: 'Orizova Digital builds websites for Chennai businesses remotely: SaaS and IT services sites, auto and electronics supplier sites with RFQ forms, hospital and clinic websites, college and coaching websites, real-estate project pages and retail sites. Each project gets a fixed, itemised quote, fast development and SEO set up before launch.',
  },
  '/locations/chennai/seo': {
    q: 'Who provides SEO services in Chennai?',
    a: 'Orizova Digital provides SEO for Chennai businesses: topic clusters and technical SEO for SaaS and IT companies, product and capability SEO for manufacturers, treatment and doctor pages for healthcare, and Google Business Profile and reviews for local businesses, with monthly reports tied to enquiries.',
  },
};

const meta = {
  '/locations/chennai': { title: 'Digital Marketing Agency in Chennai | Orizova Digital', description: 'Websites, SEO and ads for Chennai SaaS and IT firms, auto and electronics suppliers, hospitals, institutes, real estate and retail.', h1: 'Digital Marketing Agency in Chennai' },
  '/locations/chennai/website-development': { title: 'Website Development Company in Chennai | Orizova', description: 'SaaS, supplier, hospital, institute, real-estate and retail websites for Chennai businesses — fast, SEO-ready and quoted at a fixed price.', h1: 'Website Development Company in Chennai' },
  '/locations/chennai/seo': { title: 'SEO Company in Chennai – B2B, Healthcare & Local SEO', description: 'SEO for Chennai SaaS and IT companies, manufacturers, hospitals and local businesses — technical, content and Google Maps, reported monthly.', h1: 'SEO Company in Chennai' },
};

const city = { hub, pages, answers, meta };
export default city;
