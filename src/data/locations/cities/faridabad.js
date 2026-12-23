// Faridabad: city hub + city × service pages (original copy).
const hub = {
  slug: 'faridabad',
  city: 'Faridabad',
  region: 'Haryana (Delhi NCR)',
  tagline: 'Websites, SEO & lead generation for Faridabad manufacturers, hospitals, schools, builders and local businesses — NIT to Greater Faridabad, Sector 15 to Ballabgarh',
  intro:
    "Faridabad is one of NCR’s oldest industrial cities — auto components, engineering goods, machinery and fabrication units fill its industrial sectors — and also a fast-growing home for families moving into Greater Faridabad and the sectors along the Mathura Road. Orizova Digital builds catalogue websites and B2B lead systems for Faridabad manufacturers, and local websites, Google Maps visibility and ads for hospitals, schools, clinics and retailers.",
  areas: ['NIT Faridabad', 'Sector 15–16', 'Sector 21', 'Sector 37', 'Greater Faridabad (Neharpar)', 'Ballabgarh', 'Old Faridabad', 'Surajkund', 'Mathura Road', 'Sector 86–89'],
  industries: ['Manufacturers & engineering units', 'Hospitals & clinics', 'Schools & coaching', 'Real estate', 'Retail & showrooms', 'Packers, movers & home services'],
  focus:
    'Faridabad manufacturers usually need B2B enquiries from across India; local businesses need nearby families. We plan for whichever you need — product SEO and Google Ads for the first, Google Maps and radius ads for the second.',
  sections: [
    {
      type: 'prose',
      tag: 'The Faridabad market',
      h2: 'An industrial base and a growing residential city',
      paras: [
        'Many Faridabad manufacturers supply large OEMs and have relied on relationships for decades. But procurement teams and new buyers now search online first — for a specific component, material or process. A website with clear capabilities, machinery, certifications you hold and product pages can bring enquiries that would never have reached you through contacts alone.',
        'On the residential side, Greater Faridabad and the newer sectors have added thousands of families who search for schools, hospitals, clinics, gyms and home services near them. These businesses compete on Google Maps and reviews, where a little consistent effort goes a long way.',
      ],
    },
    {
      type: 'cards',
      tag: 'Where to start',
      h2: 'Popular starting points in Faridabad',
      items: [
        { title: 'Website development in Faridabad', desc: 'Manufacturer catalogues and local business websites.', to: '/locations/faridabad/website-development', cta: 'Websites in Faridabad' },
        { title: 'SEO in Faridabad', desc: 'Product SEO and local SEO.', to: '/locations/faridabad/seo', cta: 'SEO company in Faridabad' },
        { title: 'Manufacturers', desc: 'B2B lead generation for industrial businesses.', to: '/industries/manufacturers-exporters' },
        { title: 'Home services', desc: 'Leads for packers & movers, repairs and interiors.', to: '/industries/home-services' },
      ],
    },
  ],
  faqs: [
    ['Do you work with Faridabad businesses?', 'Yes. Our team is based in Delhi NCR, so meetings can be arranged; most work runs over calls and WhatsApp.'],
    ['Can you get B2B enquiries for a manufacturing unit?', 'Yes — a capability-focused website, product pages, Google search ads for specific products, LinkedIn presence and directory listings. See [manufacturers & exporters](/industries/manufacturers-exporters).'],
    ['Do you help schools in Greater Faridabad with admissions?', 'Yes — admission-focused websites, Google profiles and admission-season campaigns.'],
    ['Can ads target only Greater Faridabad?', 'Yes, by radius or pin code on both Meta and Google.'],
  ],
};

const pages = [
  {
    city: 'faridabad',
    service: 'website-development',
    label: 'Website development company in Faridabad',
    banner: 'Capability and catalogue websites for Faridabad manufacturers, and fast local websites for hospitals, schools, builders, retailers and service businesses.',
    intro: {
      h2: 'Show buyers what your factory can do',
      paras: [
        'A purchase manager looking for a new supplier of machined components or sheet-metal parts wants to know a few things quickly: what you make, the processes and machines you have, the industries you supply, the quality systems you follow and how to send a drawing for a quote. Most industrial websites hide this behind generic text.',
        'We build Faridabad manufacturer websites that put capabilities first, with product and process pages that rank on Google, and an enquiry form that accepts drawings or specifications. For local businesses, we build fast, simple websites that turn nearby searches into calls.',
        'Before you ask for a quote, look at [websites we have designed and the technology behind them](/services/website-development). It helps you decide how large your first version should be.',
      ],
    },
    blocks: [
      {
        type: 'cards',
        tag: 'Popular in Faridabad',
        h2: 'Websites we build for Faridabad businesses',
        items: [
          { title: 'Manufacturer capability websites', desc: 'Processes, machinery, industries served, quality and RFQ forms with file upload.', to: '/industries/manufacturers-exporters' },
          { title: 'Product catalogue websites', desc: 'Categories and product pages with specifications and downloadable datasheets.', to: '/industries/manufacturers-exporters' },
          { title: 'Hospital & clinic websites', desc: 'Departments, doctors and appointment requests.', to: '/industries/clinics' },
          { title: 'School websites', desc: 'Admissions, transport, fee enquiries and notices.', to: '/industries/education' },
          { title: 'Real-estate websites', desc: 'Project pages for Greater Faridabad and the newer sectors.', to: '/industries/real-estate' },
          { title: 'Home-service websites', desc: 'Service pages, areas covered and quick quote forms.', to: '/industries/home-services' },
        ],
      },
      {
        type: 'prose',
        tag: 'For manufacturers',
        h2: 'What buyers look for on an industrial website',
        bullets: [
          'Processes and capacities — CNC machining, press shop, fabrication, painting, assembly — with real photos',
          'Materials, tolerances and size ranges you can handle',
          'Industries and types of customers you supply (with permission before naming any customer)',
          'Certifications you actually hold, such as ISO standards',
          'An RFQ form that accepts drawings, quantities and timelines',
        ],
      },
      {
        type: 'process',
        h2: 'How we work',
        steps: [
          { title: 'Plant & product walkthrough', desc: 'Over a call or visit — what makes you the right supplier.' },
          { title: 'Structure', desc: 'Capabilities, products and industries pages.' },
          { title: 'Design', desc: 'Clean, professional design for approval.' },
          { title: 'Build', desc: 'RFQ forms, datasheets, analytics and SEO.' },
          { title: 'Launch', desc: 'Listed on Google and handed over.' },
        ],
      },
      {
        type: 'faq',
        faqs: [
          ['Can you photograph our factory?', 'We can coordinate a photographer or guide your team on what to shoot. Real photos make industrial websites far more credible.'],
          ['What does a website cost?', 'We quote a fixed price after understanding the number of products and pages. See our [website cost guide](/blog/website-cost-in-delhi-ncr).'],
          ['Can buyers download our catalogue?', 'Yes — PDFs and datasheets can be offered directly or in exchange for contact details.'],
          ['Do you also do SEO?', 'Yes — see [SEO in Faridabad](/locations/faridabad/seo).'],
        ],
      },
    ],
  },
  {
    city: 'faridabad',
    service: 'seo',
    label: 'SEO company in Faridabad',
    banner: 'Product SEO for Faridabad manufacturers and local SEO for hospitals, schools and service businesses.',
    intro: {
      h2: 'Be found by buyers and by neighbours',
      paras: [
        'Faridabad SEO usually means one of two things. For manufacturers, it is about ranking product and process pages for searches like "sheet metal fabrication Faridabad" or "precision machining supplier" across NCR and India. For local businesses, it is about winning Google Maps in your sector.',
        'We build the right plan for your business, do the work every month and report on enquiries — not just rankings.',
      ],
    },
    blocks: [
      {
        type: 'prose',
        tag: 'What we do',
        h2: 'Our SEO services in Faridabad',
        bullets: [
          'Keyword research by product, process and industry',
          'Product and capability page optimisation',
          'Google Business Profile and reviews for local businesses',
          'Technical SEO and structured data',
          'B2B directory and industry listings',
          'Monthly reports focused on enquiries',
        ],
      },
      {
        type: 'cards',
        tag: 'Industries',
        h2: 'Faridabad businesses we often help',
        items: [
          { title: 'Manufacturers', desc: 'National product and process rankings.', to: '/industries/manufacturers-exporters' },
          { title: 'Hospitals & clinics', desc: 'Speciality pages and Maps visibility.', to: '/industries/clinics' },
          { title: 'Schools', desc: 'Admission-season visibility.', to: '/industries/education' },
          { title: 'Home services', desc: 'Service-area profiles across NCR.', to: '/industries/home-services' },
        ],
      },
      { type: "prose", tag: "Faridabad specifics", h2: "Old Faridabad, NIT and the new sectors", paras: ["Faridabad’s older areas — NIT, Old Faridabad and Ballabgarh — have established markets, hospitals and schools, while Greater Faridabad and the sectors along the Mathura Road and expressways have many new residents searching for everything nearby. Your profile and pages should name the sectors you serve and a landmark people recognise.", "For industrial businesses in the sector-based industrial areas, buyers rarely search by area; they search by product or process. Capability pages and product SEO matter more than Maps."], bullets: ["**NIT & Sector 15–16** — hospitals, schools, retail and professional services", "**Greater Faridabad (Neharpar)** — new societies, schools, clinics and home services", "**Industrial sectors & Mathura Road** — manufacturers and engineering units", "**Ballabgarh & Old Faridabad** — traditional markets and local businesses"] },
      {
        type: 'faq',
        faqs: [
          ['How long does SEO take for a manufacturer?', 'Specific product searches can rank within a few months; broad terms take longer.'],
          ['Is IndiaMART enough?', 'Directories bring enquiries but you compete with many suppliers on the same page. Your own website builds a channel you control.'],
          ['Can you guarantee rankings?', 'No. We guarantee clear work and honest reporting.'],
          ['Do you run Google Ads too?', 'Yes — see our [Google Ads service](/services/google-ads).'],
        ],
      },
    ],
  },
];

const answers = {
  '/locations/faridabad': {
    q: 'Which digital marketing agency works with Faridabad businesses?',
    a: 'Orizova Digital builds catalogue and capability websites and B2B lead systems for Faridabad manufacturers and engineering units, and local websites, Google Maps optimisation and ads for hospitals, schools, clinics, builders, retailers and home-service businesses across NIT, Greater Faridabad, Ballabgarh and the Mathura Road sectors.',
  },
  '/locations/faridabad/website-development': {
    q: 'Who builds websites for Faridabad manufacturers?',
    a: 'Orizova Digital builds Faridabad manufacturer websites that show processes, machinery, materials, industries served and certifications, with product pages that rank and RFQ forms that accept drawings. It also builds fast websites for local hospitals, schools, builders and service businesses, with fixed quotes.',
  },
  '/locations/faridabad/seo': {
    q: 'Who does SEO in Faridabad?',
    a: 'Orizova Digital does SEO for Faridabad businesses: product and process SEO for manufacturers targeting buyers across NCR and India, and local SEO — Google Business Profile, reviews and sector pages — for hospitals, schools and service businesses. Monthly reports focus on enquiries.',
  },
};

const meta = {
  '/locations/faridabad': { title: 'Digital Marketing Agency in Faridabad | Orizova', description: 'Websites, SEO and lead generation for Faridabad manufacturers, hospitals, schools, builders and service businesses — B2B and local marketing.', h1: 'Digital Marketing Agency in Faridabad' },
  '/locations/faridabad/website-development': { title: 'Website Development Company in Faridabad | Orizova', description: 'Capability and catalogue websites for Faridabad manufacturers, plus fast websites for hospitals, schools, builders and local businesses.', h1: 'Website Development Company in Faridabad' },
  '/locations/faridabad/seo': { title: 'SEO Company in Faridabad – Industrial & Local SEO', description: 'Product and process SEO for Faridabad manufacturers, and Google Maps and local SEO for hospitals, schools and service businesses.', h1: 'SEO Company in Faridabad' },
};

const city = { hub, pages, answers, meta };
export default city;
