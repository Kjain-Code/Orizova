// Surat: city hub + website development (original copy, Dec 2026).
// Remote work from Delhi NCR: no local office, clients or results claimed.
const hub = {
  slug: 'surat',
  city: 'Surat',
  region: 'Gujarat',
  tagline: 'Websites, Meta ads, SEO, AI videos and WhatsApp automation for Surat saree and fabric sellers, lab-grown diamond and jewellery brands, embroidery units, builders and clinics',
  intro:
    'Surat makes what the rest of India resells. Sarees, dress material and embroidery leave the Ring Road markets in bulk, and diamonds are cut in Varachha and Katargam for buyers across the world. Yet much of the margin goes to whoever owns the final customer. Orizova Digital works with Surat businesses remotely to help them reach resellers, retailers and end customers under their own brand name.',
  areas: ['Ring Road textile markets', 'Varachha & Katargam', 'Adajan & Pal', 'Vesu & VIP Road', 'Athwa & Ghod Dod Road', 'Sarthana & Kamrej', 'Udhna & Pandesara', 'Sachin GIDC', 'Hazira'],
  industries: ['Sarees & dress material', 'Embroidery & fabric mills', 'Diamond & jewellery', 'D2C fashion brands', 'Real estate', 'Clinics & hospitals', 'Chemicals & engineering', 'Restaurants & retail'],
  focus:
    'Wholesale and retail need different plans. For wholesalers we focus on reseller enquiries: a catalogue, a minimum order and a WhatsApp chat. For brands selling single pieces we focus on the store, COD confirmation, returns and video ads, because a saree that looks different from its photo comes back.',
  sections: [
    {
      type: 'prose',
      tag: 'The Surat market',
      h2: 'From market shop to your own brand',
      paras: [
        'Sending photos in WhatsApp groups still sells fabric in Surat, but it has limits. Designs are copied within days, buyers compare only the rate, and every order depends on one phone. A website and a proper WhatsApp setup give the same buyers a catalogue, an order record and a reason to return to you.',
        'Jewellery is moving in the same direction. Lab-grown diamond sellers now reach customers through Instagram and video calls, where certificates, clear photos and a patient reply matter more than a big showroom.',
      ],
    },
    {
      type: 'cards',
      tag: 'Where to start',
      h2: 'Popular starting points in Surat',
      items: [
        { title: 'Website development in Surat', desc: 'Saree stores, wholesale catalogues, jewellery and project websites.', to: '/locations/surat/website-development', cta: 'Websites in Surat' },
        { title: 'Meta ads in Surat', desc: 'Reseller enquiries, saree sales and jewellery leads from Facebook and Instagram.', to: '/locations/surat/meta-ads', cta: 'Meta ads in Surat' },
        { title: 'AI product videos', desc: 'Turn saree and jewellery photos into short videos for ads and listings.', to: '/services/ai-product-videos' },
        { title: 'WhatsApp automation for stores', desc: 'COD confirmation, cart reminders and order updates. Setup and support come through our technology partner.', to: '/services/whatsapp-shopify-automation' },
      ],
    },
    {
      type: 'prose',
      tag: 'Language',
      h2: 'Hindi for buyers, Gujarati for the neighbourhood',
      paras: [
        'Resellers from Bihar, Rajasthan, Uttar Pradesh and Telangana are usually most comfortable in Hindi. Local clinics, builders and restaurants can use Gujarati. Export and jewellery buyers need English. One business may need all three, so we match the language to the audience of each ad.',
      ],
    },
  ],
  faqs: [
    ['Do you work from Surat?', 'No. We are in Delhi NCR and work with Surat businesses on calls and WhatsApp. Product photos can be shared online, so distance is rarely a problem.'],
    ['Can ads bring saree resellers instead of single-piece buyers?', 'Yes. The ad and the first WhatsApp question should both state the minimum order, so retail shoppers drop out early. See [Meta ads in Surat](/locations/surat/meta-ads).'],
    ['How can we reduce COD returns?', 'Confirm each COD order before dispatch, show honest photos and give fabric details. Our guide explains [how COD confirmation on WhatsApp reduces returns](/blog/reduce-cod-rto-whatsapp-confirmation).'],
    ['Can you make videos from our saree photos?', 'Yes, if the photos are clear. We check that colour and border stay true to the product. See [AI product videos](/services/ai-product-videos).'],
  ],
};

const pages = [
  {
    city: 'surat',
    service: 'website-development',
    label: 'Website development company in Surat',
    banner: 'Online saree stores, wholesale textile catalogues, diamond and jewellery websites, builder project pages and clinic sites for Surat businesses, built to work with WhatsApp selling.',
    intro: {
      h2: 'Two very different websites: retail and wholesale',
      paras: [
        'A retail customer wants to see the drape, the blouse piece, the delivery date and the return rule. A reseller wants the set size, the rate enquiry and new designs every week. Put both on one page and neither is happy.',
        'So the first thing we ask a Surat business is who should be ordering. Then we build for that person, remotely from Delhi NCR, with your approval at every stage. How we work and what you own at the end is on the [website development page](/services/website-development).',
      ],
    },
    blocks: [
      {
        type: 'cards',
        tag: 'Popular in Surat',
        h2: 'Websites we build for Surat businesses',
        items: [
          { title: 'Saree & kurti online stores', desc: 'Fabric, length and wash-care details, video, COD, size guide and simple returns.', to: '/services/ecommerce-solutions' },
          { title: 'Wholesale textile catalogues', desc: 'Designs by set, with minimum order and an enquiry that arrives on WhatsApp with the design number.', to: '/industries/manufacturers-exporters' },
          { title: 'Diamond & jewellery brands', desc: 'Certificate details, ring-size help, custom-order steps and video-call booking.', to: '/industries/retail-showrooms' },
          { title: 'Embroidery & processing units', desc: 'Machines, capacity and job-work enquiry forms for garment brands.', to: '/industries/manufacturers-exporters' },
          { title: 'Real-estate projects', desc: 'Flats, shops and plots in Vesu, Pal and Sarthana with GujRERA number and visit booking.', to: '/services/real-estate-website-development' },
          { title: 'Clinics & hospitals', desc: 'Doctors, treatments, timings and appointment requests.', to: '/services/clinic-website-development' },
        ],
      },
      {
        type: 'prose',
        tag: 'Textile stores',
        h2: 'What an online saree store has to get right',
        bullets: [
          '**Colour**: photos in daylight plus one short video, so fewer parcels come back',
          '**Search filters**: fabric, occasion and price range, because shoppers rarely know a design name',
          '**Stock**: one count for the shop, website and marketplaces',
          '**COD**: a confirmation message before packing',
          '**Repeat buyers**: opt-in at checkout, so you can tell them about new designs on WhatsApp',
        ],
      },
      {
        type: 'prose',
        tag: 'Choosing a platform',
        h2: 'Shopify, WooCommerce or a catalogue site?',
        paras: [
          'Selling single pieces every day usually suits Shopify. WooCommerce fits if you already use WordPress and have someone to maintain it. A pure wholesaler may need neither: a quick catalogue with WhatsApp enquiry can be enough. Compare them in our [store platform guide](/blog/shopify-vs-woocommerce-vs-custom-website-india).',
        ],
      },
      {
        type: 'faq',
        faqs: [
          ['Can we hide wholesale rates from the public?', 'Yes. Rates can be shown only after login or sent on WhatsApp after you check the buyer.'],
          ['Can you upload hundreds of designs?', 'Yes, in bulk from a sheet. We agree on the photo names and columns first, so your team can add new designs later.'],
          ['Will the store connect with courier and payment companies?', 'Yes. Payment gateways and courier tools are connected and tested with real orders before launch.'],
          ['How much does a store cost?', 'It depends on product count, features and who prepares the photos and text. See published ranges in the [website cost guide](/blog/website-development-cost-india). You get a fixed quote from us.'],
        ],
      },
    ],
  },
];

const answers = {
  '/locations/surat': {
    q: 'Which digital marketing agency works with Surat textile and jewellery businesses?',
    a: 'Orizova Digital works remotely with Surat saree and fabric sellers, embroidery units, diamond and jewellery brands, builders and clinics. From Delhi NCR it builds online stores and wholesale catalogues, runs Facebook and Instagram ads for resellers or retail buyers, makes AI product videos, handles SEO and helps set up WhatsApp automation through a technology partner.',
  },
  '/locations/surat/website-development': {
    q: 'Who builds saree and textile websites in Surat?',
    a: 'Orizova Digital builds online saree stores, wholesale textile catalogues, jewellery websites, builder project pages and clinic sites for Surat businesses. Work is done remotely from Delhi NCR. Retail stores get COD, courier and return pages; wholesale sites get set sizes, minimum orders and WhatsApp enquiries that carry the design number.',
  },
};

const meta = {
  '/locations/surat': { title: 'Digital Marketing Agency in Surat | Orizova Digital', description: 'Websites, Meta ads, AI product videos, SEO and WhatsApp automation for Surat saree sellers, textile units, jewellery brands, builders and clinics.', h1: 'Digital Marketing Agency in Surat' },
  '/locations/surat/website-development': { title: 'Website Development Company in Surat | Orizova', description: 'Online saree stores, wholesale textile catalogues, jewellery and builder websites for Surat, with COD and WhatsApp enquiries. Fixed quote after a call.', h1: 'Website Development Company in Surat' },
};

const city = { hub, pages, answers, meta };
export default city;
