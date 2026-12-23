// SEO phase 2 (Dec 2026): local depth for the city hubs.
// Each entry adds (1) a local prose section on how our 5 focus industries
// play out in that city, (2) optional city-specific lines on the
// "Industries we specialise in" cards, and (3) local FAQs. Merged in locations.js.
// Facts only: well-known local geography; the only client facts used are the
// Hyderabad villa-plots campaign and Morphic Spaces (Chandigarh Tricity).

const hubLocal = {
  noida: {
    h2: 'How Noida’s key industries win customers online',
    paras: [
      'Noida is our home market, so we know its search patterns street by street. Builders and brokers along the Noida Expressway and in Sectors 150, 137 and 128 compete for the same buyers, and project pages with real prices, RERA details and fast WhatsApp follow-up decide who gets the site visit — see [real estate marketing](/industries/real-estate). Clinics and diagnostic centres in Sectors 18, 50 and 62 are chosen on Google Maps, where an accurate, NMC-compliant profile matters more than ads — see [digital marketing for doctors](/industries/clinics).',
      'Coaching institutes and schools across Sectors 62 and 15 fill batches through demo-class bookings ([education marketing](/industries/education)); interior designers serving the new societies need portfolio-led websites ([architects & interiors](/industries/architects)); and the many D2C brands run from Noida’s offices and warehouses need fast Shopify stores and profitable Meta ads ([D2C & e-commerce](/industries/ecommerce-d2c)).',
    ],
    lines: {
      clinics: 'Google Maps and factual clinic pages for Sectors 18, 50 and 62',
      'real-estate': 'Project pages and site-visit leads along the Noida Expressway',
      education: 'Demo-class bookings for institutes in Sectors 62 and 15',
      architects: 'Portfolio websites for designers serving new Noida societies',
      'ecommerce-d2c': 'Shopify stores and Meta ads for Noida-based brands',
    },
    faqs: [
      ['Can we meet you in person in Noida?', 'Yes. Our team is based in Noida, so in-person meetings are easy to arrange for Noida and Greater Noida businesses; most day-to-day work happens on WhatsApp and calls.'],
      ['Which Noida sectors do you cover for local SEO?', 'All of them. We set up Google Business Profiles and location pages for businesses from Sector 18 and Sector 62 to the Noida Expressway sectors and Greater Noida West.'],
      ['Do you make AI video ads for Noida real estate projects?', 'Yes — AI presenter ads and labelled walkthroughs. See [AI video ads for real estate](/services/ai-video-ads-real-estate) and real examples on our [AI video samples](/ai-video-samples) page.'],
    ],
  },

  'greater-noida': {
    h2: 'Greater Noida: new homes, colleges and growing local demand',
    paras: [
      'Greater Noida grew around planned sectors, large residential townships and a dense cluster of colleges in Knowledge Park. Greater Noida West (Noida Extension) has thousands of families in new societies, and the Yamuna Expressway corridor towards Jewar has drawn plot and housing projects. Builders and brokers here need project pages with real starting prices and RERA numbers, ads that filter by budget, and quick WhatsApp follow-up — see [real estate marketing](/industries/real-estate) and our [real estate lead generation guide](/blog/real-estate-lead-generation-india).',
      'Colleges and coaching institutes around Knowledge Park and Pari Chowk compete for admissions every season ([education marketing](/industries/education)). New residents search for nearby clinics and dentists on Google Maps ([clinics](/industries/clinics)), and for interior designers to fit out new flats ([architects & interiors](/industries/architects)).',
    ],
    lines: {
      clinics: 'Google Maps visibility for clinics serving new societies',
      'real-estate': 'Leads for Greater Noida West and Yamuna Expressway projects',
      education: 'Admissions for colleges and institutes near Knowledge Park',
      architects: 'Interior design leads from new flat owners',
      'ecommerce-d2c': 'Stores and ads for brands shipping from Greater Noida',
    },
    faqs: [
      ['Do you work with builders on the Yamuna Expressway?', 'Yes. We build project landing pages with price bands, plot sizes and RERA details, and run Meta and Google ads with WhatsApp follow-up for plot and housing projects.'],
      ['Can you help an interior designer get clients in Greater Noida West?', 'Yes — a portfolio website, Google Business Profile and Instagram that show real completed flats, plus ads aimed at new societies. See [architects & interiors](/industries/architects).'],
      ['Are you close enough to meet?', 'Yes. Our team is in Noida, a short drive from Greater Noida, so meetings in person are easy to arrange.'],
    ],
  },

  ghaziabad: {
    h2: 'How Ghaziabad businesses grow with digital marketing',
    paras: [
      'Ghaziabad is a city of large residential hubs — Indirapuram, Vaishali, Vasundhara, Raj Nagar Extension and Crossings Republik — with better connections every year from the Delhi-Meerut Expressway and the Namo Bharat (RRTS) corridor. That makes it a strong market for [real estate marketing](/industries/real-estate): buyers compare projects on their phones, and the builder or broker who replies first with clear prices and RERA details usually gets the visit.',
      'Families in these societies search for nearby clinics and dentists on Google Maps ([clinics](/industries/clinics)), tuition and coaching for school and competitive exams ([education](/industries/education)), and interior designers for new flats ([architects & interiors](/industries/architects)). Ghaziabad’s traders and manufacturers selling online need fast stores and ads that pay for themselves ([D2C & e-commerce](/industries/ecommerce-d2c)).',
    ],
    lines: {
      clinics: 'Map visibility for clinics in Indirapuram, Vaishali and Raj Nagar',
      'real-estate': 'Site-visit leads for projects along the Delhi-Meerut Expressway',
      education: 'Enquiries for tuition and coaching centres in large societies',
      architects: 'Leads from new flat owners in Ghaziabad townships',
      'ecommerce-d2c': 'Online stores for Ghaziabad traders and brands',
    },
    faqs: [
      ['Can you target ads to specific Ghaziabad societies?', 'Yes. Meta ads can target a radius around a society or a cluster such as Indirapuram or Crossings Republik, which works well for clinics, tuition centres and interior designers.'],
      ['Do you help Raj Nagar Extension real estate projects?', 'Yes — project pages, Meta and Google ads, and WhatsApp follow-up. See [real estate marketing](/industries/real-estate).'],
      ['Is your team near Ghaziabad?', 'Yes. We are based in Noida, next door, and work with Ghaziabad clients in person or over WhatsApp and calls.'],
    ],
  },

  delhi: {
    h2: 'Delhi’s biggest markets — and how they are won online',
    paras: [
      'Delhi is several markets in one. Its coaching hubs — Mukherjee Nagar and Old Rajinder Nagar for civil services, Laxmi Nagar for commerce and Kalu Sarai for engineering entrances — are among the most competitive in India, and institutes win on clear course pages, honest results and fast follow-up ([education marketing](/industries/education)). South and West Delhi have dense clusters of clinics, dental practices and diagnostic centres chosen on Google Maps, within the NMC rules ([clinics](/industries/clinics)).',
      'Interior designers and architects compete for South Delhi homes and offices with portfolio websites and Instagram ([architects & interiors](/industries/architects)); Delhi’s many D2C brands and wholesalers need fast stores and profitable Meta ads ([D2C & e-commerce](/industries/ecommerce-d2c)); and brokers selling in Delhi and across NCR need project pages and quick WhatsApp replies ([real estate](/industries/real-estate)).',
    ],
    lines: {
      clinics: 'NMC-compliant visibility for clinics across South and West Delhi',
      'real-estate': 'Leads for Delhi brokers and NCR project sales',
      education: 'Admissions for institutes in Mukherjee Nagar, Laxmi Nagar and more',
      architects: 'Portfolio sites for South Delhi designers and architects',
      'ecommerce-d2c': 'Shopify stores and Meta ads for Delhi brands',
    },
    faqs: [
      ['Do you work with coaching institutes in Mukherjee Nagar and Laxmi Nagar?', 'Yes — course and batch pages, demo-class booking, Google search ads, Meta lead forms and WhatsApp follow-up, with results claims kept verifiable. See [education marketing](/industries/education).'],
      ['Can you meet us in Delhi?', 'Yes. Our team is in Noida, so meetings in Delhi can be arranged; most work happens over WhatsApp, calls and video meetings.'],
      ['Do you work with South Delhi clinics under the new NMC rules?', 'Yes. We keep websites, Google profiles and posts factual and educational, without testimonials, before/after photos or discounts. See [digital marketing for doctors](/industries/clinics).'],
    ],
  },

  gurugram: {
    h2: 'Gurugram: premium property, corporate demand and D2C brands',
    paras: [
      'Gurugram’s real estate market is driven by premium projects on Golf Course Road, Golf Course Extension Road, Dwarka Expressway and Sohna Road, with buyers who compare carefully and expect polished project pages, honest prices and quick answers. We build those pages and the lead systems behind them — see [real estate marketing](/industries/real-estate) and [real estate website development](/services/real-estate-website-development).',
      'The city is also home to many D2C and consumer brands, which need fast stores and Meta ads judged on profit, not clicks ([D2C & e-commerce](/industries/ecommerce-d2c)). Aesthetic, dental and specialist clinics serving professionals across the city need NMC-compliant visibility ([clinics](/industries/clinics)); interior designers win premium apartments and offices with strong portfolios ([architects & interiors](/industries/architects)); and test-prep and upskilling institutes run admission campaigns ([education](/industries/education)).',
    ],
    lines: {
      clinics: 'NMC-safe visibility for aesthetic, dental and specialist clinics',
      'real-estate': 'Premium project pages for Golf Course Road and Dwarka Expressway',
      education: 'Admission campaigns for test-prep and upskilling institutes',
      architects: 'Portfolios for designers of premium homes and offices',
      'ecommerce-d2c': 'Profit-focused Meta ads for Gurugram D2C brands',
    },
    faqs: [
      ['Do you make AI video ads for Gurugram real estate?', 'Yes — AI presenter ads and labelled walkthroughs, with RERA details on screen. See [AI video ads for real estate](/services/ai-video-ads-real-estate).'],
      ['Can you help a D2C brand lower its cost per purchase?', 'We work on creative testing, offers, landing pages and tracking together — see [D2C & e-commerce](/industries/ecommerce-d2c). We never promise a fixed ROAS.'],
      ['Do you build websites for Gurugram interior designers?', 'Yes — fast portfolio websites with project galleries and enquiry forms. See [architects & interiors](/industries/architects).'],
    ],
  },

  lucknow: {
    h2: 'Lucknow’s growing sectors and how they find customers online',
    paras: [
      'Lucknow is growing in every direction — Gomti Nagar Extension, Shaheed Path, Sultanpur Road and Raebareli Road all have new housing projects, and buyers increasingly come from NRI and out-of-city families who research online first. Project pages with real prices, RERA details and fast WhatsApp replies make the difference ([real estate marketing](/industries/real-estate)).',
      'Lucknow is also a major coaching centre, with institutes in Aliganj, Kapoorthala and Hazratganj preparing students for civil services, engineering and medical entrances ([education marketing](/industries/education)). Hospitals and clinics across Gomti Nagar and Alambagh need factual, NMC-compliant visibility ([clinics](/industries/clinics)); interior designers serve new homes ([architects & interiors](/industries/architects)); and chikankari and craft brands sell across India and abroad online ([D2C & e-commerce](/industries/ecommerce-d2c)).',
    ],
    lines: {
      clinics: 'Factual visibility for clinics in Gomti Nagar and Alambagh',
      'real-estate': 'Leads for projects on Shaheed Path and Sultanpur Road',
      education: 'Admissions for institutes in Aliganj and Kapoorthala',
      architects: 'Portfolio sites for Lucknow interior designers',
      'ecommerce-d2c': 'Online stores for chikankari and craft brands',
    },
    faqs: [
      ['Can you help a chikankari brand sell online?', 'Yes — a Shopify or custom store with good product photos, variants, shipping across India and Meta ads. See [D2C & e-commerce](/industries/ecommerce-d2c).'],
      ['Do you work with Aliganj and Kapoorthala coaching institutes?', 'Yes — course pages, demo-class booking, search ads and WhatsApp follow-up. See [education marketing](/industries/education).'],
      ['Do you make Hindi ads for Lucknow businesses?', 'Yes. We write Hindi and Hinglish ads and make AI video ads in Hindi — see [AI UGC ads](/services/ai-ugc-ads).'],
    ],
  },

  kanpur: {
    h2: 'Beyond manufacturing: Kanpur’s clinics, coaching and new housing',
    paras: [
      'Alongside its industries, Kanpur is a large market for healthcare: hospitals and clinics around Swaroop Nagar, Civil Lines and Kidwai Nagar draw patients from across the region, and patients increasingly check Google Maps first — so complete, factual, NMC-compliant profiles matter ([clinics](/industries/clinics)). Kakadeo’s coaching institutes compete hard for engineering and medical aspirants every year ([education marketing](/industries/education)).',
      'New housing projects on the city’s edges need project pages and fast follow-up ([real estate](/industries/real-estate)); interior designers serve new homes and showrooms ([architects & interiors](/industries/architects)); and Kanpur’s leather goods and textile makers can build their own brands online instead of selling only through traders ([D2C & e-commerce](/industries/ecommerce-d2c)).',
    ],
    lines: {
      clinics: 'Google Maps visibility for clinics in Swaroop Nagar and Civil Lines',
      'real-estate': 'Project pages and leads for new Kanpur housing',
      education: 'Admission campaigns for Kakadeo coaching institutes',
      architects: 'Portfolio websites for Kanpur designers',
      'ecommerce-d2c': 'Online brands for leather goods and textile makers',
    },
    faqs: [
      ['Can a Kanpur leather maker sell directly to customers online?', 'Yes — a branded online store, product photography guidance, marketplace listings and Meta ads. See [D2C & e-commerce](/industries/ecommerce-d2c).'],
      ['Do you work with Kanpur hospitals and clinics?', 'Yes, within the NMC advertising guidelines: factual websites, doctor profiles and Google Business Profiles. See [digital marketing for doctors](/industries/clinics).'],
      ['Do you make Hindi video ads?', 'Yes — AI video ads in Hindi and English. See [AI UGC ads](/services/ai-ugc-ads).'],
    ],
  },

  varanasi: {
    h2: 'Varanasi: pilgrims, students and Banarasi brands online',
    paras: [
      'Varanasi’s economy is shaped by millions of visitors, a large student population around BHU and Lanka, and its famous weaving. Hospitals and clinics near BHU and in Sigra and Mahmoorganj serve patients from across eastern Uttar Pradesh and Bihar, and need factual, NMC-compliant visibility on Google Maps ([clinics](/industries/clinics)). Coaching institutes near BHU and in Sigra compete for students preparing for entrance and government exams ([education marketing](/industries/education)).',
      'Banarasi saree and handloom brands can sell directly to customers across India and abroad with a good online store and Meta ads ([D2C & e-commerce](/industries/ecommerce-d2c)). Housing projects along the Ring Road and in growing suburbs need project pages and quick follow-up ([real estate](/industries/real-estate)), and interior designers serve new homes and hotels ([architects & interiors](/industries/architects)).',
    ],
    lines: {
      clinics: 'Factual visibility for clinics near BHU, Sigra and Mahmoorganj',
      'real-estate': 'Leads for housing projects along the Ring Road',
      education: 'Enquiries for coaching institutes near BHU and Sigra',
      architects: 'Portfolio websites for designers of homes and hotels',
      'ecommerce-d2c': 'Online stores for Banarasi saree and handloom brands',
    },
    faqs: [
      ['Can a Banarasi saree brand get orders from outside India?', 'Yes — an online store with international shipping, product pages written for overseas buyers and targeted ads. See [D2C & e-commerce](/industries/ecommerce-d2c).'],
      ['Do you work with coaching institutes near BHU?', 'Yes — course pages, demo-class booking and admission campaigns. See [education marketing](/industries/education).'],
      ['Do you make AI video ads in Hindi?', 'Yes, labelled where required. See [AI UGC ads](/services/ai-ugc-ads).'],
    ],
  },

  meerut: {
    h2: 'Meerut: faster links to Delhi, new housing and growing demand',
    paras: [
      'The Delhi-Meerut Expressway and the Namo Bharat (RRTS) corridor have brought Meerut much closer to Delhi, and new housing projects along the corridor are marketing to buyers from both cities. Project pages with real prices and RERA details, ads that filter by budget, and fast WhatsApp follow-up are what turn that interest into site visits ([real estate marketing](/industries/real-estate)).',
      'Meerut is also a strong coaching and education centre, with institutes and schools competing for admissions ([education](/industries/education)); hospitals and clinics in areas like Shastri Nagar and Garh Road need factual, NMC-compliant visibility ([clinics](/industries/clinics)); interior designers serve new homes ([architects & interiors](/industries/architects)); and the city’s sports goods makers can build direct-to-customer brands online ([D2C & e-commerce](/industries/ecommerce-d2c)).',
    ],
    lines: {
      clinics: 'Factual visibility for clinics in Shastri Nagar and Garh Road',
      'real-estate': 'Leads for projects along the Delhi-Meerut corridor',
      education: 'Admissions for Meerut schools and coaching institutes',
      architects: 'Portfolio websites for Meerut interior designers',
      'ecommerce-d2c': 'Direct-to-customer brands for sports goods makers',
    },
    faqs: [
      ['Can a Meerut sports goods maker sell directly to players?', 'Yes — a branded online store, product videos and Meta ads to players and clubs across India. See [D2C & e-commerce](/industries/ecommerce-d2c).'],
      ['Do you work with real estate projects on the Delhi-Meerut Expressway?', 'Yes — project pages, ads and WhatsApp follow-up. See [real estate lead generation in India](/blog/real-estate-lead-generation-india).'],
      ['Can you meet us in Meerut?', 'Our team is in Noida, an easy drive away, so meetings can be arranged; most work happens over WhatsApp and calls.'],
    ],
  },

  agra: {
    h2: 'Agra beyond tourism: clinics, coaching, housing and footwear brands',
    paras: [
      'Agra’s residents need the same services as any growing city. Hospitals and clinics across Kamla Nagar, Sikandra and Delhi Gate serve patients from the wider region and need factual, NMC-compliant visibility on Google Maps ([clinics](/industries/clinics)). Coaching institutes and schools compete for admissions every year ([education marketing](/industries/education)).',
      'Housing projects along Fatehabad Road, Shastripuram and the city’s expanding edges market to local families and buyers from outside the city ([real estate](/industries/real-estate)); interior designers serve new homes, hotels and showrooms ([architects & interiors](/industries/architects)); and Agra’s footwear and leather makers can build their own direct-to-customer brands online ([D2C & e-commerce](/industries/ecommerce-d2c)).',
    ],
    lines: {
      clinics: 'Google Maps visibility for clinics in Kamla Nagar and Sikandra',
      'real-estate': 'Leads for housing on Fatehabad Road and Shastripuram',
      education: 'Admission enquiries for Agra coaching institutes and schools',
      architects: 'Portfolio sites for designers of homes, hotels and showrooms',
      'ecommerce-d2c': 'Online footwear and leather brands from Agra',
    },
    faqs: [
      ['Can an Agra footwear maker start selling online under its own brand?', 'Yes — a Shopify store, size guides, product videos and Meta ads. See [D2C & e-commerce](/industries/ecommerce-d2c).'],
      ['Do you work with clinics in Agra?', 'Yes, within the NMC advertising guidelines — factual websites, doctor profiles and Google Business Profiles. See [clinics](/industries/clinics).'],
      ['Do you make video ads for Agra businesses?', 'Yes — reels editing and AI video ads in Hindi and English. See [AI UGC ads](/services/ai-ugc-ads).'],
    ],
  },

  dehradun: {
    h2: 'Dehradun: schools, coaching, clinics and second homes',
    paras: [
      'Dehradun is known for its boarding schools and defence-exam coaching, and education is the city’s biggest marketing category: institutes compete for NDA, CDS and other aspirants from across India, and parents research thoroughly ([education marketing](/industries/education)). Hospitals and clinics on Rajpur Road, in Ballupur and across the city need factual, NMC-compliant visibility ([clinics](/industries/clinics)).',
      'Villas and apartments on Sahastradhara Road, Rajpur Road and towards Mussoorie attract second-home buyers from Delhi NCR and beyond, who decide online first ([real estate](/industries/real-estate)). Interior designers and architects serve these homes and the city’s hospitality projects ([architects & interiors](/industries/architects)), and local food, wellness and craft brands can sell across India online ([D2C & e-commerce](/industries/ecommerce-d2c)).',
    ],
    lines: {
      clinics: 'Factual visibility for clinics on Rajpur Road and in Ballupur',
      'real-estate': 'Second-home buyer leads for Sahastradhara and Rajpur Road',
      education: 'Admissions for schools and defence coaching institutes',
      architects: 'Portfolios for designers of homes and hospitality projects',
      'ecommerce-d2c': 'Online stores for Uttarakhand food and wellness brands',
    },
    faqs: [
      ['Can you help a Dehradun real estate project reach Delhi NCR buyers?', 'Yes — project pages and Meta and Google ads targeted at Delhi NCR buyers, with WhatsApp follow-up. See [real estate marketing](/industries/real-estate).'],
      ['Do you work with Dehradun clinics and hospitals?', 'Yes, within the NMC advertising guidelines. See [digital marketing for doctors](/industries/clinics).'],
      ['Can you help a Dehradun food brand sell online?', 'Yes — an online store, product photography guidance and Meta ads. See [D2C & e-commerce](/industries/ecommerce-d2c).'],
    ],
  },

  jaipur: {
    h2: 'Jaipur: coaching, crafts, clinics and new housing',
    paras: [
      'Jaipur is a large coaching centre, with institutes around Gopalpura and Mahaveer Nagar preparing students for engineering, medical and government exams ([education marketing](/industries/education)). Its block-printed textiles, jewellery and handicrafts have strong direct-to-customer potential in India and abroad ([D2C & e-commerce](/industries/ecommerce-d2c)).',
      'Housing projects along Ajmer Road, Jagatpura, Tonk Road and Mansarovar market to local families and buyers from other cities ([real estate](/industries/real-estate)); hospitals and clinics in Malviya Nagar, C-Scheme and Vaishali Nagar need factual, NMC-compliant visibility ([clinics](/industries/clinics)); and interior designers and architects serve homes, heritage hotels and showrooms ([architects & interiors](/industries/architects)).',
    ],
    lines: {
      clinics: 'Factual visibility for clinics in Malviya Nagar and C-Scheme',
      'real-estate': 'Leads for projects on Ajmer Road, Jagatpura and Tonk Road',
      education: 'Admissions for coaching institutes around Gopalpura',
      architects: 'Portfolios for designers of homes and heritage hotels',
      'ecommerce-d2c': 'Online stores for block-print, jewellery and craft brands',
    },
    faqs: [
      ['Can a Jaipur block-print brand sell abroad?', 'Yes — an online store with international shipping, product pages for overseas buyers and targeted ads. See [D2C & e-commerce](/industries/ecommerce-d2c).'],
      ['Do you work with Gopalpura coaching institutes?', 'Yes — course pages, demo-class booking, search ads and WhatsApp follow-up. See [education marketing](/industries/education).'],
      ['Do you make AI video ads for Jaipur real estate projects?', 'Yes, with RERA details on screen. See [AI video ads for real estate](/services/ai-video-ads-real-estate).'],
    ],
  },

  chandigarh: {
    h2: 'The Tricity market: design, immigration, clinics and new housing',
    paras: [
      'Chandigarh’s planned sectors and the wider Tricity have a strong design culture, and architects and interior designers win clients with portfolio websites that show real projects. We designed and built the website for Morphic Spaces, a spatial design studio in the Chandigarh Tricity — see the [Morphic Spaces project](/portfolio/morphic-spaces) and [architects & interiors](/industries/architects).',
      'IELTS, PTE and study-abroad institutes in Sectors 34 and 17 compete hard for students ([education marketing](/industries/education)); hospitals and clinics across the city need factual, NMC-compliant visibility ([clinics](/industries/clinics)); housing projects in New Chandigarh, Zirakpur and Kharar market to Tricity families and NRI buyers ([real estate](/industries/real-estate)); and Punjabi fashion and food brands sell across India online ([D2C & e-commerce](/industries/ecommerce-d2c)).',
    ],
    lines: {
      clinics: 'NMC-safe visibility for Chandigarh hospitals and clinics',
      'real-estate': 'Leads for New Chandigarh, Zirakpur and Kharar projects',
      education: 'Student enquiries for IELTS and study-abroad institutes',
      architects: 'Portfolio websites — like our work for Morphic Spaces',
      'ecommerce-d2c': 'Online stores for Punjabi fashion and food brands',
    },
    faqs: [
      ['Have you worked with design studios in the Tricity?', 'Yes. We designed and built the website for Morphic Spaces, a spatial design studio in the Chandigarh Tricity. See the [project](/portfolio/morphic-spaces).'],
      ['Do you work with IELTS and study-abroad institutes in Sector 34?', 'Yes — course pages, demo-class booking and policy-compliant ads. See [education marketing](/industries/education).'],
      ['Do you work with real estate projects in Zirakpur and New Chandigarh?', 'Yes — project pages, Meta and Google ads, and WhatsApp follow-up. See [real estate marketing](/industries/real-estate).'],
    ],
  },

  mohali: {
    h2: 'Mohali: IT City, Airport Road housing and growing services',
    paras: [
      'Mohali has grown fast around IT City, Aerocity and Airport Road, with new housing projects marketing to Tricity families, professionals and NRI buyers who research online before visiting ([real estate marketing](/industries/real-estate)). The Tricity also has a strong design scene: we designed and built the website for Morphic Spaces, a spatial design studio in the Chandigarh Tricity — see the [Morphic Spaces project](/portfolio/morphic-spaces) and [architects & interiors](/industries/architects).',
      'IELTS, PTE and coaching institutes in Mohali’s phases compete for students ([education](/industries/education)); hospitals and clinics serving the Tricity and Punjab need factual, NMC-compliant visibility ([clinics](/industries/clinics)); and Mohali-based brands sell across India online ([D2C & e-commerce](/industries/ecommerce-d2c)).',
    ],
    lines: {
      clinics: 'NMC-safe visibility for Mohali hospitals and clinics',
      'real-estate': 'Leads for Airport Road, Aerocity and IT City projects',
      education: 'Student enquiries for IELTS, PTE and coaching institutes',
      architects: 'Portfolio websites — like our work for Morphic Spaces',
      'ecommerce-d2c': 'Online stores and ads for Mohali-based brands',
    },
    faqs: [
      ['Do you make AI video ads for Mohali real estate projects?', 'Yes — AI presenter ads and labelled walkthroughs. See [AI video ads for real estate](/services/ai-video-ads-real-estate).'],
      ['Have you built websites for design studios in the Tricity?', 'Yes — we designed and built the website for Morphic Spaces, a spatial design studio in the Chandigarh Tricity. See the [project](/portfolio/morphic-spaces).'],
      ['Can you help a Mohali hospital or clinic online?', 'Yes, within the NMC advertising guidelines. See [digital marketing for doctors](/industries/clinics).'],
    ],
  },

  hyderabad: {
    h2: 'Hyderabad: real estate, IT-corridor clinics, training institutes and brands',
    paras: [
      'Hyderabad’s real estate market stretches from the IT corridor — Gachibowli, Kokapet, Tellapur and Narsingi — to villa and plot projects towards Shadnagar and beyond. We have run Meta click-to-WhatsApp ads here for a villa-plots project: 39 WhatsApp enquiries in six days for about ₹2,627 in ad spend (see the [case study](/case-studies)). We also made AI video ads for villa and plot projects in Hyderabad — see our [AI video samples](/ai-video-samples) and [AI video ads for real estate](/services/ai-video-ads-real-estate).',
      'Ameerpet and Dilsukhnagar are known for training and coaching institutes ([education marketing](/industries/education)); clinics across the IT corridor serve busy professionals who choose on Google Maps ([clinics](/industries/clinics)); interior designers fit out new apartments and villas ([architects & interiors](/industries/architects)); and Hyderabad’s D2C brands need fast stores and profitable Meta ads ([D2C & e-commerce](/industries/ecommerce-d2c)).',
    ],
    lines: {
      clinics: 'Map visibility for clinics serving the IT corridor',
      'real-estate': 'Click-to-WhatsApp leads — our Hyderabad case study',
      education: 'Enquiries for training institutes in Ameerpet and Dilsukhnagar',
      architects: 'Portfolio websites for designers of apartments and villas',
      'ecommerce-d2c': 'Stores and Meta ads for Hyderabad D2C brands',
    },
    faqs: [
      ['Have you run real estate ads in Hyderabad?', 'Yes. For a villa-plots project we ran Meta click-to-WhatsApp ads that brought 39 WhatsApp enquiries in six days (18–23 Nov 2026) for about ₹2,627. See the [case study](/case-studies).'],
      ['Do you build real estate websites for Hyderabad builders?', 'Yes — project pages with price bands, floor plans, RERA details and lead capture to WhatsApp and your CRM. See [real estate website development](/services/real-estate-website-development).'],
      ['Do you work with Ameerpet training institutes?', 'Yes — course pages, demo-class booking, search ads and WhatsApp follow-up. See [education marketing](/industries/education).'],
    ],
  },
  /* Added 23 Dec 2026: the seven hubs that had no local section. No `lines`
     here, so these pages keep their own industry mix. */
  mumbai: {
    h2: 'Mumbai: plan by suburb, not by city',
    paras: [
      'A customer in Borivali rarely crosses the city for a dentist, a salon or a gym, and a Navi Mumbai family has its own set of choices. For local businesses we therefore plan Google Maps, ads and landing pages around one belt at a time — western suburbs, central suburbs, the island city, Thane or Navi Mumbai — and widen only when the first belt pays for itself. The nearest railway or metro station is often a better location line than the full address.',
      'Property marketing has its own rules. MahaRERA requires the registration number and the project QR code in advertisements, so we plan space for both from the first draft of a post, landing page or video ([real estate marketing](/industries/real-estate)). For fashion, beauty and food brands selling nationwide, the suburb matters less than product pages and fresh ad creative ([D2C and e-commerce](/industries/ecommerce-d2c)).',
    ],
    faqs: [
      ['Should my Mumbai ads be in English, Hindi or Marathi?', 'It depends on the suburb and the product. We usually test two languages with the same offer and keep the one that brings better enquiries, not just cheaper clicks.'],
      ['Can one Google Business Profile cover Mumbai, Thane and Navi Mumbai?', 'One genuine location gets one profile. If you have staffed branches in each city, each can have its own. If you travel to customers, you set a service area instead of adding addresses you do not have.'],
    ],
  },

  pune: {
    h2: 'Pune: two cities’ worth of buyers, on two calendars',
    paras: [
      'Demand in Pune follows the academic year as much as the festival calendar. Students and parents look for colleges, coaching, hostels and PGs before the June–July intake, so institutes need course pages and ads live by early spring ([education marketing](/industries/education)). Cafés, gyms and salons in Kothrud, Viman Nagar and Karve Nagar feel the same wave a few weeks later.',
      'The industrial side works differently. A component supplier in Bhosari, Pimpri-Chinchwad or Chakan is judged by a purchase team that wants processes, machine lists, tolerances and certificates before a call. That calls for detailed capability pages and search rather than reels ([manufacturers and exporters](/industries/manufacturers-exporters)). Housing projects around Hinjewadi, Wakad and Kharadi must carry their MahaRERA number and QR code in every ad.',
    ],
    faqs: [
      ['When should a Pune institute start its admission campaign?', 'Have course pages and tracking ready by February or March, run ads through the exam and result months, and keep a small follow-up campaign going until the batch starts.'],
      ['We supply auto parts in Chakan. Is Instagram useful?', 'Usually as a second step. Start with capability pages, search and LinkedIn, because buyers look for a process or part. Short factory videos then help when a buyer checks who you are.'],
    ],
  },

  bengaluru: {
    h2: 'Bengaluru: neighbourhood demand and national brands',
    paras: [
      'Traffic shapes how Bengaluru buys. People in Whitefield, HSR Layout or Yelahanka look for a clinic, class or restaurant they can reach without crossing the city, so a tight radius and an accurate Maps pin beat city-wide targeting. A business with two branches should give each one its own page with timings, parking and the nearest metro station.',
      'Startups and consumer brands have the opposite problem: their buyers are everywhere. They need clear positioning, comparison and use-case pages for search, and enough ad creative to keep learning ([startups and SaaS](/industries/startups-saas), [D2C brands](/industries/ecommerce-d2c)). We work in English by default and add Kannada or Hindi versions when the audience is local and mixed.',
    ],
    faqs: [
      ['How far should a Bengaluru clinic or café target its ads?', 'Start with the area people can reach in about 20–30 minutes at the time they would visit, not a fixed 10 km circle. We adjust it once we see where enquiries come from.'],
      ['Do you make Kannada ads?', 'We can produce Kannada versions of ads and captions. We ask your team or a native speaker to approve the wording before it goes live.'],
    ],
  },

  ludhiana: {
    h2: 'Ludhiana: sell the season before it starts',
    paras: [
      'Ludhiana’s knitwear trade books winter stock in the summer. Retailers and distributors look for ranges, sizes per box and minimum quantities months before the first cold evening, so catalogue pages, WhatsApp catalogues and dealer campaigns should be live well before August. Cycle, auto-part and machine-tool makers sell all year, and win by naming the exact part, size and application on the page ([manufacturers and exporters](/industries/manufacturers-exporters)).',
      'The consumer side runs on weddings, study-abroad plans and family visits. Showrooms and venues see demand build towards winter, when relatives from abroad are in town ([events and weddings](/industries/events-weddings)). Study-visa and IELTS centres need careful, factual pages without promises on visas ([immigration consultants](/industries/immigration-consultants)).',
    ],
    faqs: [
      ['When should a Ludhiana knitwear brand start marketing for winter?', 'For wholesale, get the catalogue and dealer campaign live between May and August. For direct sales to shoppers, start building from September and push hardest from November to January.'],
      ['Should our export pages be separate from our retail pages?', 'Yes. Export buyers want specifications, capacity and packing details. Retail shoppers want price, size and delivery. One page trying to do both usually does neither well.'],
    ],
  },

  faridabad: {
    h2: 'Faridabad: old industrial sectors, new homes across the canal',
    paras: [
      'Faridabad is really two markets. The older city — NIT, the numbered sectors and the industrial belt along Mathura Road — has established factories, showrooms and hospitals with loyal customers but dated websites. Greater Faridabad, also called Neharpar, is newer: families moving into its societies are choosing a school, a dentist, a gym and an interior designer for the first time, mostly on Google Maps.',
      'So the first job differs. A manufacturer needs product and capability pages that a buyer in another state can find ([manufacturers](/industries/manufacturers-exporters)). A clinic or school in Neharpar needs an accurate Maps listing and sector-level pages. Builders outside the Gurugram district register with the Panchkula bench of Haryana RERA, and that number has to appear in the ads ([real estate marketing](/industries/real-estate)).',
    ],
    faqs: [
      ['Should a Faridabad business also target Delhi and Gurugram?', 'Manufacturers and specialists, yes, because buyers will travel or order remotely. For clinics, schools and shops, cover your own sectors well first. Ads in south Delhi cost more and bring fewer visits.'],
      ['Can you meet us in Faridabad?', 'Yes. Our team is in Delhi NCR, so a meeting or a shoot in Faridabad can be arranged. Most regular work happens on calls and WhatsApp.'],
    ],
  },

  panchkula: {
    h2: 'Panchkula: a planned city with its own searches',
    paras: [
      'Many Panchkula businesses hide inside “Chandigarh” marketing and miss the people closest to them. Residents search by sector — a dentist in Sector 11, a tuition centre in Sector 15, a gym near Mansa Devi Complex — and prefer somewhere they can reach in a few minutes. A page and a Maps profile that say Panchkula clearly, with the sector and market name, are the simplest improvement most local businesses can make.',
      'The second group of customers is passing through. Panchkula is on the road to Kalka, Kasauli and Shimla, so restaurants, stays and showrooms near the highway can reach weekend travellers as well as residents ([hotels and travel](/industries/hotels-travel)). Property ads need the Haryana RERA number, not the Punjab or Chandigarh one, even when the buyer lives in the Tricity ([real estate marketing](/industries/real-estate)).',
    ],
    faqs: [
      ['Should my Panchkula business target “Chandigarh” keywords?', 'Use Panchkula as the main location, because that is where you are. Mention Chandigarh and Mohali only if customers from there really visit you or you serve them at home.'],
      ['Do I need separate pages for Chandigarh, Mohali and Panchkula?', 'Only if you have a branch, or a clearly different service, in each city. Otherwise one strong page that explains which areas you serve is better than three near-copies.'],
    ],
  },

  indirapuram: {
    h2: 'Indirapuram: win the few kilometres around you',
    paras: [
      'Indirapuram is compact, dense and full of competitors, so the search that matters is “near me”. Two clinics in neighbouring khands can appear in completely different map results. We begin with the basics that decide those results: the right primary category, accurate timings, recent photos, the khand and landmark in the description, and genuine reviews collected every week ([local SEO](/services/local-seo)).',
      'Borders matter as well. Residents move easily between Indirapuram, Vaishali, Vasundhara, Crossings Republik and Noida Sector 62, and many work in Noida or Delhi. Tutors, clinics and salons do better with evening and weekend slots shown clearly than with a bigger ad radius. Property dealers handle mostly resale and rental flats, which need current listings rather than one permanent project page ([real estate marketing](/industries/real-estate)).',
    ],
    faqs: [
      ['Is Indirapuram separate from Ghaziabad for SEO?', 'It is part of Ghaziabad, but people search for it by name. If you are based in Indirapuram, use it in your page title, address line and Maps description, and mention Ghaziabad as the wider city.'],
      ['How big should my ad radius be in Indirapuram?', 'For a salon, clinic or tuition centre, start with about 3–5 km and check where paying customers come from. A wider radius often adds people who will not travel through the traffic.'],
    ],
  },
};

export default hubLocal;
