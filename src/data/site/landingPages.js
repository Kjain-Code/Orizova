// Top-level landing pages rendered by pages/core/LandingPage.jsx (SEO phase 2).
//   /ai-video-samples                 — India; AI video gallery by industry (VideoObject schema)
//   /global                           — clients outside India
//   /white-label-agency-partner       — agencies in the US, UK, UAE, Australia
//   /ai-video-ads-dubai-real-estate   — Dubai / UAE real estate
// Global pages: neutral international English, no ₹ prices ("pricing on request
// in USD"), no payment methods named. Videos are real (data/work/creativeWork.js).
// Rules: no invented clients, numbers or results.

export const GLOBAL_AREAS = ['United States', 'United Kingdom', 'United Arab Emirates', 'Australia', 'Canada'];

// AI video groups on /ai-video-samples (creativeWork ids, in order).
export const SAMPLE_GROUPS = [
  {
    id: 'real-estate',
    h2: 'Real estate: villas, plots and project ads',
    intro: 'Ads for villa and plot projects in and around Hyderabad — an AI luxury villa ad, an AI villa walkthrough (visualisation) and an AI presenter ad for villa plots. These are the formats we recommend for [AI video ads for real estate](/services/ai-video-ads-real-estate).',
    ids: [13, 15, 12],
  },
  {
    id: 'services',
    h2: 'AI UGC presenter videos',
    intro: 'AI presenter reels we made for our own brand, Orizova Digital: why a new website needs SEO, Google Ads vs Meta Ads, social media management and Meta ads, each explained in under a minute. The same format works for consultants, coaching institutes, apps and B2B services. See [AI UGC ads](/services/ai-ugc-ads) and [AI avatar videos](/services/ai-avatar-videos).',
    ids: [22, 23, 14, 18, 19],
  },
  {
    id: 'festive',
    h2: 'AI story films & festive ads',
    intro: 'Short AI story films for the Christmas season, including a concept ad that ends on a Shikhar pack (a sample, not a client project), plus a product ad for festive gift hampers. Useful for D2C brands, retailers and seasonal campaigns. See [AI product videos](/services/ai-product-videos).',
    ids: [21, 20, 11],
  },
];

const landingPages = {
  /* ------------------------------------------------------------------ */
  'ai-video-samples': {
    crumb: 'AI Video Samples',
    aiVideo: true,
    banner: 'Real AI video ads we have made — real estate, AI presenter and product ads — grouped by industry, with what each format is good for.',
    intro: {
      h2: 'See the work before you brief us',
      paras: [
        'Every video on this page is a real AI video made by Orizova Digital: for property projects in Hyderabad, for festive gifting, and for our own brand. Nothing is a stock demo from a tool’s website. Tap any video to play it with sound.',
        'Use them to judge the quality, the pacing and how we handle captions, hooks and labels — then tell us what you sell. We will suggest the format that fits your product and your buyers, and send a fixed, written quote. **Orizova’s AI video ads start from ₹1,299 per ad.** For the formats explained in detail, see [AI UGC ads](/services/ai-ugc-ads) and [AI video production](/services/ai-video-production).',
      ],
    },
    samples: true,
    blocks: [
      {
        type: 'prose',
        tag: 'How to use these samples',
        h2: 'Which format fits your business?',
        bullets: [
          '**Real estate developers and brokers:** presenter project ads and labelled walkthroughs — see [AI video ads for real estate](/services/ai-video-ads-real-estate)',
          '**D2C and e-commerce brands:** UGC-style presenter ads and product videos with several hooks — see [AI UGC ads](/services/ai-ugc-ads)',
          '**Coaching institutes, consultants and services:** an AI presenter explaining the offer in Hindi or English — see [AI avatar videos](/services/ai-avatar-videos)',
          '**Retail and seasonal campaigns:** short product and festive story ads — see [AI product videos](/services/ai-product-videos)',
          '**Clinics:** general health-information explainers only, with no AI “doctor”, testimonials or claims, in line with the NMC 2026 rules',
        ],
        after: ['Want a sample closer to your category? Use the form below or message us on WhatsApp and we will share relevant work.'],
      },
      {
        type: 'prose',
        tag: 'Watch like a buyer',
        h2: 'How to judge an AI video before you order one',
        paras: ['Play two or three samples on your phone, first with the sound off. Then check these points, on our work or anyone else’s:'],
        table: {
          caption: 'Quality checks for AI video ads',
          head: ['Check', 'Good sign', 'Warning sign'],
          rows: [
            ['First two seconds', 'You know what is being offered', 'A slow logo or an empty scene'],
            ['Face and lips', 'The words match the mouth, even in Hindi', 'Lips drift or the face changes between cuts'],
            ['Hands and objects', 'The product keeps its shape and label', 'Extra fingers, bent packs or unreadable text'],
            ['Captions', 'Large, correct and clear of the app buttons', 'Spelling mistakes or text under the like icon'],
            ['Honesty', 'Visualisations and AI people are labelled', 'An AI person posing as a real customer'],
            ['Ending', 'One clear next step', 'Three offers and two phone numbers'],
          ],
        },
        after: ['Property teams outside India can also see how the same formats are adapted for [Dubai brokers and developers](/ai-video-ads-dubai-real-estate).'],
      },
      {
        type: 'faq',
        faqs: [
          ['Are these real AI videos made by Orizova?', 'Yes. Every video on this page was produced by Orizova Digital — for real estate projects in Hyderabad, festive gifting and our own brand.'],
          ['How much does an AI video ad cost?', 'Orizova’s AI video ads start from ₹1,299 per ad. Extra hooks, languages, longer runtimes and walkthrough-style visualisations cost more, and you get a fixed, written quote before work starts.'],
          ['Can you make AI videos in Hindi?', 'Yes. We make Hindi, English and Hinglish versions with captions, and other Indian languages on request.'],
          ['Are AI videos labelled?', 'Where rules or platforms require it, yes. Realistic AI content should be labelled in India, and we add a clear note such as “Video created using AI”.'],
          ['Can I see samples for my industry?', 'Yes. Tell us your product or category through the form or WhatsApp and we will share the closest examples we have.'],
        ],
      },
      {
        type: 'links',
        h2: 'AI video services and guides',
        links: [
          { to: '/services/ai-ugc-ads', label: 'AI UGC ads' },
          { to: '/services/ai-video-ads-real-estate', label: 'AI video ads for real estate' },
          { to: '/services/ai-avatar-videos', label: 'AI avatar videos' },
          { to: '/services/ai-product-videos', label: 'AI product videos' },
          { to: '/blog/ai-video-production-cost-india', label: 'AI video cost in India' },
          { to: '/blog/ai-ugc-vs-human-ugc-cost-india', label: 'AI UGC vs human UGC: cost' },
          { to: '/creative-work', label: 'All our video work' },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  global: {
    crumb: 'Global',
    global: true,
    banner: 'AI UGC video ads, AI avatar videos, websites and Shopify stores for brands and agencies in the US, UK, UAE, Australia and Canada — produced by a remote team in India, with working-hour overlap and clear communication.',
    intro: {
      h2: 'A remote production team for brands outside India',
      paras: [
        'Orizova Digital is a website development, digital marketing and AI video agency based in Noida, India. Alongside clients across India, we work with brands, founders and agencies abroad on four things we do well remotely: AI UGC video ads, AI avatar videos, websites, and Shopify stores.',
        'You get a small, senior team that writes, produces and builds — not a marketplace of freelancers. Briefs, drafts and approvals happen over email, WhatsApp and Zoom, with a clear plan and a fixed, written quote before work starts. **Pricing is on request in USD**: tell us what you need and we will send a quote for your exact scope.',
      ],
    },
    blocks: [
      {
        type: 'cards',
        tag: 'What we do for global clients',
        h2: 'Services we deliver worldwide',
        items: [
          { title: 'AI UGC video ads', desc: 'Creator-style “talking to camera” ads with AI presenters in English, with several hooks and sizes per script for Meta, TikTok and YouTube testing.', to: '/services/ai-ugc-ads', cta: 'AI UGC ads' },
          { title: 'AI avatar videos', desc: 'Presenter videos for explainers, onboarding, product updates and FAQs — a stock presenter or, with written consent, a digital twin of you.', to: '/services/ai-avatar-videos', cta: 'AI avatar videos' },
          { title: 'Websites', desc: 'Fast, SEO-ready marketing websites and landing pages built mobile-first, with analytics and conversion tracking set up.', to: '/services/website-development', cta: 'Websites' },
          { title: 'Shopify stores', desc: 'Shopify store setup, theme customisation, speed work and tracking for D2C brands selling in their own market.', to: '/services/ecommerce-solutions', cta: 'Shopify' },
          { title: 'White-label for agencies', desc: 'The same services delivered under your agency’s brand, under NDA, with your client never contacting us.', to: '/white-label-agency-partner', cta: 'Partner with us' },
          { title: 'Real estate video ads (UAE)', desc: 'AI presenter ads and labelled property walkthroughs for brokers and developers in Dubai and the wider UAE.', to: '/ai-video-ads-dubai-real-estate', cta: 'Dubai real estate' },
        ],
      },
      {
        type: 'videos',
        ids: [13, 15, 14, 19],
        tag: 'Real samples',
        h2: 'AI videos we have made',
        intro: 'Real AI video ads from our portfolio. More, grouped by industry, on our [AI video samples](/ai-video-samples) page. Our live websites are in the [portfolio](/portfolio).',
      },
      {
        type: 'prose',
        tag: 'How we work remotely',
        h2: 'Process, time zones and communication',
        paras: [
          'We are in India Standard Time (UTC+5:30). That gives a full working-day overlap with the UAE, where we make [off-plan and listing video ads](/ai-video-ads-dubai-real-estate), a comfortable afternoon overlap with the UK, and morning overlap with Australia. For the US and Canada we schedule calls in your morning, which is our evening, and keep everything else moving asynchronously, so you often wake up to finished drafts.',
        ],
        bullets: [
          '**Communication:** email for briefs and approvals, WhatsApp for quick questions, Zoom or Google Meet for kick-off and reviews',
          '**One point of contact** who writes in clear English and replies within one working day',
          '**Shared folders** for briefs, scripts, drafts and final files; you own everything we deliver',
          '**Written scope** — deliverables, revision rounds and timelines agreed before we start',
          '**Payments:** international payments accepted; the method is confirmed in your quote',
        ],
      },
      {
        type: 'process',
        h2: 'How a global project runs',
        steps: [
          { title: 'Intro call', desc: 'A 20–30 minute call on Zoom or Google Meet at a time that suits your time zone.' },
          { title: 'Plan & quote', desc: 'A written plan with scope, timeline and a fixed price in USD.' },
          { title: 'Production', desc: 'Scripts or designs for approval first, then production with drafts shared in a common folder.' },
          { title: 'Review & delivery', desc: 'Agreed revision rounds, then final files, source files and logins handed over.' },
        ],
      },
      {
        type: 'prose',
        tag: 'Turnaround',
        h2: 'Typical turnaround times',
        paras: ['Realistic timelines from an approved brief; we confirm exact dates in the quote.'],
        bullets: [
          'AI UGC ad batch: first drafts in about 3–5 working days',
          'AI avatar explainer series: about 1–2 weeks, depending on length and number of videos',
          'Landing page: about 1–2 weeks',
          'Marketing website: about 3–6 weeks',
          'Shopify store: about 3–6 weeks, depending on catalogue size and integrations',
        ],
      },
      {
        type: 'faq',
        faqs: [
          ['Do you work with clients outside India?', 'Yes. We work remotely with brands and agencies in the US, UK, UAE, Australia and Canada on AI video ads, AI avatar videos, websites and Shopify stores.'],
          ['How much do your services cost?', 'Pricing is on request in USD. We send a fixed, written quote for your exact scope after a short call or a written brief.'],
          ['Which time zone are you in?', 'India Standard Time (UTC+5:30). We overlap fully with the UAE, in the afternoon with the UK, and we schedule calls in the morning for US and Canadian clients.'],
          ['How do we communicate?', 'Email for briefs and approvals, WhatsApp for quick questions, and Zoom or Google Meet for calls.'],
          ['How do payments work?', 'International payments are accepted. The payment method and schedule are confirmed in your quote.'],
          ['Do you sign NDAs?', 'Yes. We are happy to sign an NDA before you share client or product details.'],
          ['Are the AI videos in English?', 'Yes — neutral international English by default. We tell you honestly if a language or accent you need is not something we can deliver well.'],
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  'white-label-agency-partner': {
    crumb: 'White-Label Partner',
    global: true,
    banner: 'White-label AI UGC ads, AI avatar videos, websites and Shopify development for agencies in the US, UK, UAE and Australia — delivered under your brand, under NDA, with realistic turnaround times.',
    intro: {
      h2: 'Extra production capacity, under your agency’s name',
      paras: [
        'Agencies win more work than their in-house team can produce, especially when clients start asking for AI video ads every month. Hiring for every spike is slow; handing work to random freelancers is risky. Orizova Digital works as a white-label production partner: you own the client relationship and the strategy, we write, produce and build behind the scenes.',
        'We deliver white-label AI UGC ads, AI avatar videos, websites and Shopify stores. Everything ships with your branding or none at all, your client never hears from us, and we are happy to sign an NDA before you share anything. **Pricing is on request in USD**, quoted per project or as a monthly capacity arrangement.',
      ],
    },
    blocks: [
      {
        type: 'cards',
        tag: 'What you can outsource',
        h2: 'White-label services for agencies',
        items: [
          { title: 'White-label AI UGC ads', desc: 'Scripted creator-style ads with AI presenters, several hooks and sizes per script, ready for your client’s Meta, TikTok or YouTube campaigns.' },
          { title: 'White-label AI avatar videos', desc: 'Explainers, onboarding, product updates and FAQ videos with stock presenters, or consent-based digital twins of your client’s spokesperson.' },
          { title: 'White-label web development', desc: 'Marketing websites and landing pages built from your designs or ours — fast, responsive and handed over with clean code and documentation.' },
          { title: 'White-label Shopify development', desc: 'Store setup, theme customisation, speed improvements and tracking for your D2C clients.' },
          { title: 'Real estate video ads', desc: 'AI presenter ads and labelled walkthroughs for your property clients, including in the UAE.' },
          { title: 'Overflow & rush capacity', desc: 'A dependable extra team for launches, pitches and seasonal peaks, booked in advance.' },
        ],
      },
      {
        type: 'prose',
        tag: 'How white-label works',
        h2: 'Your brand, your client, our production',
        bullets: [
          '**NDA-friendly:** we sign your NDA, or ours, before any client details are shared',
          '**Your branding:** files, folders and documents carry your agency name or no branding at all',
          '**No client contact:** we work only with your team unless you ask us to join a call as part of your team',
          '**You set the price:** we quote you; what you charge your client is your business',
          '**Clean handover:** final files, source files, code repositories and logins go to you',
          '**Honest scope:** we tell you upfront if a brief is outside what we do well',
        ],
      },
      {
        type: 'videos',
        ids: [13, 15, 14, 19],
        tag: 'Real samples',
        h2: 'Examples of our AI video work',
        intro: 'Real videos from our own portfolio. More on our [AI video samples](/ai-video-samples) page; live websites are in the [portfolio](/portfolio).',
      },
      {
        type: 'process',
        h2: 'How we start working with an agency',
        steps: [
          { title: 'Intro call', desc: 'Your services, clients, tools, quality bar and the kind of work you want to outsource.' },
          { title: 'NDA & pilot', desc: 'NDA signed, then one paid pilot project so you can judge quality, speed and communication.' },
          { title: 'Workflow', desc: 'Briefing template, shared folders, review rounds and a single point of contact agreed.' },
          { title: 'Ongoing capacity', desc: 'Per-project quotes or a monthly arrangement for a set volume of videos or development hours.' },
        ],
      },
      {
        type: 'prose',
        tag: 'Turnaround',
        h2: 'Realistic turnaround times',
        paras: ['From an approved brief. Rush slots can be booked in advance; we would rather say no than miss your client’s deadline.'],
        bullets: [
          'AI UGC ad batch (one script, several hooks): first drafts in about 3–5 working days',
          'AI avatar video: about 3–7 working days, depending on length',
          'Landing page from approved design: about 1–2 weeks',
          'Website or Shopify store: about 3–6 weeks',
          'Revisions: usually within 1–2 working days per round',
        ],
        after: ['We work in India Standard Time (UTC+5:30), with a full overlap with the UAE, an afternoon overlap with the UK and morning overlap with Australia; US agencies usually brief at the end of their day and receive drafts the next morning. Communication is by email, WhatsApp and Zoom; international payments are accepted.'],
      },
      {
        type: 'faq',
        faqs: [
          ['What is a white-label agency partner?', 'A team that produces work your agency sells under its own brand. You keep the client and the strategy; we handle production behind the scenes, under NDA.'],
          ['Do you provide white-label AI UGC ads?', 'Yes. We write and produce AI UGC ads with several hooks and sizes per script, delivered with your branding or none, ready for your client’s campaigns.'],
          ['Can I outsource web development to you?', 'Yes. We build marketing websites, landing pages and Shopify stores from your designs or ours, and hand over code, files and logins to you.'],
          ['Will you contact my clients?', 'No. We work only with your team unless you explicitly ask us to join a call as part of your team.'],
          ['How is pricing handled?', 'Pricing is on request in USD, per project or as a monthly capacity arrangement. You decide what to charge your client.'],
          ['Can we start with a small test?', 'Yes. We recommend one paid pilot project first, so you can judge quality and communication before committing to more.'],
        ],
      },
      {
        type: 'links',
        h2: 'Related pages',
        links: [
          { to: '/global', label: 'Working with clients abroad' },
          { to: '/ai-video-samples', label: 'AI video samples' },
          { to: '/ai-video-ads-dubai-real-estate', label: 'AI video ads for Dubai real estate' },
          { to: '/portfolio', label: 'Website portfolio' },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  'ai-video-ads-dubai-real-estate': {
    crumb: 'AI Video Ads for Dubai Real Estate',
    global: true,
    banner: 'AI presenter ads and clearly labelled AI property walkthroughs for brokers and developers in Dubai and the UAE — in English, sized for Instagram, Facebook, TikTok and YouTube.',
    intro: {
      h2: 'Fresh property video ads, without a new shoot every week',
      paras: [
        'Dubai’s property market moves fast: new launches every week, off-plan projects that are not built yet, and buyers comparing listings from across the world on their phones. Brokers and developers need a steady stream of video ads, but filming a presenter and a crew for every launch, unit type and payment plan is slow.',
        'Orizova Digital makes AI video ads for real estate: an AI presenter introducing a project or listing in English, walkthrough-style visualisations built from your approved renders and floor plans — always labelled as visualisations — and short launch ads with several hooks for testing. We have already produced real AI ads for villa and plot projects in Hyderabad, India; the samples are below. **Pricing is on request in USD.**',
      ],
    },
    blocks: [
      {
        type: 'videos',
        ids: [13, 15, 12],
        tag: 'Real samples',
        h2: 'AI real estate ads we have made',
        intro: 'A luxury villa ad, an AI villa walkthrough (visualisation) and an AI presenter ad for villa plots — made for projects in Hyderabad, India. The same formats work for off-plan launches and ready units in Dubai.',
      },
      {
        type: 'cards',
        tag: 'Formats',
        h2: 'AI video ad formats for Dubai brokers and developers',
        items: [
          { title: 'Off-plan launch ads', desc: 'A presenter introduces the project, location, unit types and the developer — built from your approved launch material.' },
          { title: 'AI property walkthroughs', desc: 'A visualised walk through the building and a typical unit, based on renders and floor plans, labelled as a visualisation.' },
          { title: 'Listing ads for brokers', desc: 'Short presenter ads for individual listings or areas — Dubai Marina, Downtown, JVC and so on — with several hooks per listing.' },
          { title: 'Area & lifestyle explainers', desc: 'Factual explainers on communities, travel times and amenities, for international buyers who have never visited.' },
          { title: 'Investor FAQ videos', desc: 'An AI presenter answering common buyer questions, with every statement approved by your compliance team.' },
          { title: 'Multiple hooks for testing', desc: 'The same ad opening with location, lifestyle, unit type or launch date, so you can see what your buyers respond to.' },
        ],
      },
      {
        type: 'prose',
        tag: 'Compliance',
        h2: 'Advertising permits, labels and honest visuals',
        paras: [
          'Property advertising in Dubai is regulated. Brokers and developers are responsible for obtaining the advertising permit required by the Dubai Land Department and its Real Estate Regulatory Agency (RERA) — issued through the Trakheesi system — and for showing the permit details the rules require. We design every ad with space for the permit number or QR code you provide, and we follow the platforms’ AI-content labelling rules.',
        ],
        bullets: [
          'Permit number or QR code from your Trakheesi permit placed on screen as you instruct',
          'Renders and walkthroughs labelled as visualisations, never shown as completed construction',
          'The AI presenter is a presenter — never shown as a buyer, resident or investor',
          'Prices, payment plans and handover dates only from information you confirm in writing',
          'No guaranteed returns or rental yields unless your compliance team approves the wording',
        ],
        after: ['We are not a licensed broker and do not give legal advice — please confirm the current requirements with the Dubai Land Department or your compliance team.'],
      },
      {
        type: 'process',
        h2: 'From brief to live ads',
        steps: [
          { title: 'Brief', desc: 'Project or listing details, approved renders and floor plans, permit details, target buyers and markets.' },
          { title: 'Scripts & hooks', desc: 'English scripts with three to five openings; you approve every claim before production.' },
          { title: 'Production', desc: 'AI presenter, visualised scenes, captions, music, labels and permit details.' },
          { title: 'Delivery', desc: 'Sizes for Reels, Stories, feeds, TikTok and YouTube; drafts usually in about 3–5 working days.' },
        ],
        tag: 'How it works',
      },
      {
        type: 'prose',
        tag: 'What to send',
        h2: 'A brief that gets you a usable first draft',
        table: {
          caption: 'What to send for each type of Dubai property ad',
          head: ['Ad', 'Send us', 'Decide first'],
          rows: [
            ['Off-plan launch', 'Approved renders, floor plans, unit types and the handover date', 'Which payment plan wording is approved'],
            ['Ready unit or resale', 'Real photos, size, floor, view and service details', 'Whether the price may be shown'],
            ['Area guide', 'The community, landmarks and buyer nationality you target', 'Which travel times you can support'],
            ['Agent introduction', 'Agent name, licence details and areas covered', 'Whether the agent should appear in person instead'],
          ],
        },
        after: ['If a real agent’s face matters more than speed, film the agent on a phone and use our [video editing](/services/video-editing) instead. For ads aimed at buyers in India, read [AI video ads for Indian property projects](/services/ai-video-ads-real-estate), where RERA registration rules apply.'],
      },
      {
        type: 'prose',
        tag: 'Working together',
        h2: 'Remote, with a full working-day overlap',
        paras: [
          'We work from India (UTC+5:30), which overlaps almost the entire UAE working day, so calls, reviews and quick changes happen in real time. Communication is by email, WhatsApp and Zoom, with one point of contact. International payments are accepted, and pricing is on request in USD, per project or as a monthly batch for brokerages with many listings. Agencies serving UAE clients can also work with us as a [white-label partner](/white-label-agency-partner).',
        ],
      },
      {
        type: 'faq',
        faqs: [
          ['Can AI be used for Dubai real estate video ads?', 'Yes, as long as the ads are honest: visualisations are labelled, the AI presenter is not presented as a real buyer, and the advertising permit details required by the Dubai Land Department are shown as instructed by the broker or developer.'],
          ['Do you make the videos in Arabic?', 'We produce these videos in English. We do not currently offer Arabic versions.'],
          ['Can you make a walkthrough of an off-plan project?', 'Yes, as a visualisation based on the developer’s approved renders and floor plans, clearly labelled as such.'],
          ['How much do AI property video ads cost?', 'Pricing is on request in USD, per project or as a monthly batch. We send a fixed, written quote for your exact scope.'],
          ['How fast can you deliver?', 'First drafts usually arrive in about 3–5 working days from an approved brief, depending on the number of videos and hooks.'],
          ['Do you also run the ads?', 'Our focus for UAE clients is producing the videos. Your team or agency runs the campaigns; we can advise on hooks and formats to test.'],
        ],
      },
      {
        type: 'links',
        h2: 'Related pages',
        links: [
          { to: '/global', label: 'Working with clients abroad' },
          { to: '/white-label-agency-partner', label: 'White-label partner for agencies' },
          { to: '/ai-video-samples', label: 'AI video samples' },
        ],
      },
    ],
  },
};

export default landingPages;
