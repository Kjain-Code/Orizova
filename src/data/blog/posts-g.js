// Blog posts (set G, 5 Dec 2026): buyer-intent guides for the services that
// had no supporting article — video editing charges, AI video ads for real
// estate, website cost across India, and getting customers from Instagram.
// Original writing — no invented statistics, clients, results or prices.
// Market prices need a linked source. Never quote Orizova Digital's own prices.

import socialPlans from '../services/socialPricing';

const postsG = [
  /* ------------------------------------------------------------------ */
  {
    slug: 'video-editing-charges-india',
    title: 'Video Editing Charges in India (2026): Per Reel, Per Minute and Per Hour',
    category: 'Video',
    date: '2026-12-05',
    readMins: 8,
    chips: ['Video Editing', '8 min read', 'Cost', 'India'],
    excerpt: 'Why one reel edit can cost many times more than another, the difference between per-video and monthly pricing, what a good edit includes, and how to brief an editor so you pay for fewer revisions.',
    intro: [
      'Ask five editors what a reel costs and you will get five very different answers. That is not because some are cheating — it is because “edit my video” can mean anything from trimming a clip and adding music to scripting the hook, cutting a story out of an hour of footage, animating text and making three versions for ads.',
      'This guide explains what actually decides video editing charges in India, how per-video and monthly pricing compare, what you should expect in a professional edit, and how to brief an editor so the first cut is close to final.',
    ],
    sections: [
      {
        h2: 'Quick answer: video editing rates in India (2026)',
        table: {
          caption: 'Published freelance market rates — not Orizova’s prices',
          head: ['Type of work', 'Published rate', 'Notes'],
          rows: [
            ['Instagram reel or YouTube Short', '₹500 – ₹5,000+ per video', 'Median asking price found: ₹499 a reel'],
            ['Simple edit (cuts, trimming, basic corrections)', '₹1,000 – ₹3,000 per video', 'Depends on the footage length'],
            ['Corporate video or brand film', '₹5,000 – ₹25,000+ per video', 'Interviews, sound design and graphics'],
            ['Motion graphics and animation', '₹5,000 – ₹25,000+', 'Depends on how complex the design is'],
            ['Per hour', 'Median ₹1,122 an hour', 'Middle half of listings: ₹752–₹3,000'],
            ['Per finished minute', 'Median ₹1,250 a minute', 'Middle half of listings: ₹672–₹3,000'],
          ],
          note: 'Source: [Fueler’s freelance video editing rates guide](https://www.fueler.io/blog/freelance-video-editing-rates-india-vs-global-market) (updated December 2026), which reports asking prices from marketplace listings and rate cards. Agencies usually charge more because planning, scripts and revisions are included.',
        },
      },
      {
        h2: 'What decides the price of a video edit',
        bullets: [
          '**Length of the final video.** A 20-second reel and a 10-minute YouTube video are different jobs.',
          '**Amount of raw footage.** Picking the best 30 seconds out of two hours of clips takes far longer than cutting 5 minutes of footage.',
          '**Captions and text.** Word-by-word animated captions, Hindi or English subtitles and on-screen headlines all add time.',
          '**Motion graphics.** Kinetic typography, animated logos, product call-outs and transitions are skilled work.',
          '**Colour and sound.** Matching shots shot on different phones, cleaning background noise and balancing music with voice.',
          '**Versions.** Ads usually need several hooks and sizes (9:16, 1:1, 16:9) — each one is extra editing.',
          '**Revisions and turnaround.** More revision rounds and next-day delivery cost more.',
        ],
      },
      {
        h2: 'Per-video pricing vs a monthly package',
        table: {
          caption: 'How editors usually charge',
          head: ['Pricing model', 'Works best for', 'Watch out for'],
          rows: [
            ['Per video', 'One-off ads, a brand film, an event video', 'Revisions and extra versions billed separately'],
            ['Monthly package (e.g. 8–12 reels)', 'Brands posting every week on Instagram and YouTube Shorts', 'Unused edits that don’t roll over; vague “unlimited” promises'],
            ['Per hour', 'Long or unpredictable projects', 'No cap on total cost — ask for an estimate'],
            ['Bundled with social media management', 'Businesses that also want posting, captions and replies', 'Check how many reels are included and who shoots them'],
          ],
        },
        after: [
          'If you post regularly, a monthly package is usually simpler: the editor learns your style, and your feed looks consistent. For a single campaign, per-video pricing with a fixed number of revisions keeps cost predictable.',
        ],
      },
      {
        h2: 'What a professional edit should include',
        bullets: [
          '**A hook in the first second or two** — the strongest shot or line first, not a slow logo intro.',
          '**Tight cuts** — pauses, repeats and “umm”s removed so the video moves.',
          '**Readable captions** — most people watch reels on mute.',
          '**Music that fits and is safe to use** — platform-library audio when you post natively, licensed music for ads.',
          '**A clear call to action** — what should the viewer do: call, WhatsApp, visit, buy.',
          '**The right size and safe zones** — nothing important hidden behind Instagram’s buttons or caption area.',
          '**Final files you own** — delivered in the formats each platform needs.',
        ],
        tip: {
          tone: 'tip',
          title: 'Ask for samples in your format',
          text: 'Before hiring, ask for two or three reels or ads the editor made for a business like yours. A great wedding film editor is not automatically a great ad editor.',
        },
      },
      {
        h2: 'How to brief an editor (and pay for fewer revisions)',
        steps: [
          { title: 'Say what the video is for', text: 'An Instagram reel to build trust, a Meta ad to get WhatsApp enquiries, or a YouTube video to explain a service — each is cut differently.' },
          { title: 'Share two or three references', text: 'Links to reels you like say more about pace, captions and music than any description.' },
          { title: 'Give the key message and call to action', text: 'One main point per video, and exactly what you want the viewer to do next.' },
          { title: 'Upload organised footage', text: 'One Google Drive folder, clips named or numbered, and your logo and brand colours included.' },
          { title: 'Collect feedback in one message', text: 'Timestamped, consolidated feedback from everyone who needs to approve saves a whole revision round.' },
        ],
      },
      {
        h2: 'No footage? AI video is an option',
        paras: [
          'Many businesses don’t have time to shoot every week. For product videos, presenter-style ads and explainers, [AI video production](/services/ai-video-production) can create scenes and presenters from your product photos and a script — then it is edited like any other ad. We make them for businesses across India, for example in [Hyderabad](/locations/hyderabad/ai-video-production). Prices are covered in our [AI video cost guide](/blog/ai-video-production-cost-india). See [AI video vs a traditional shoot](/blog/ai-video-vs-traditional-video-shoot) for when each makes sense.',
        ],
      },
      {
        h2: 'Video editing by Orizova Digital',
        paras: [
          'Orizova Digital edits [Instagram reels, YouTube Shorts, ad creatives and brand films](/services/video-editing) for businesses across India, from footage you shoot on your phone or camera. Watch our [reels, ads and AI videos](/creative-work), then [send us your footage for a fixed quote](/contact). Reels are also included in our [social media management plans](/services/social-media-marketing#pricing).',
        ],
      },
    ],
    faqs: [
      ['How much does video editing cost in India?', 'Published 2026 freelance rates are about ₹500–₹5,000 or more for a reel and ₹5,000–₹25,000 or more for a corporate or brand video. Length, footage, captions, graphics, versions and revisions decide the final price, so ask for a fixed quote.'],
      ['How much does a video editor charge per hour in India?', 'One analysis of Indian listings found a median asking price of ₹1,122 an hour, with the middle half between ₹752 and ₹3,000. Hourly billing has no cap, so for reels and ads a fixed price per video is usually safer.'],
      ['Is it cheaper to pay per reel or monthly?', 'If you post every week, a monthly package is usually better value and keeps your style consistent. For one-off ads or films, per-video pricing with fixed revisions is simpler.'],
      ['Can phone footage look professional after editing?', 'Yes. Good editing — a strong hook, tight cuts, captions, colour matching and clean sound — makes well-lit phone footage look professional.'],
      ['How many revisions should be included?', 'Two rounds is common. Agree the number before starting, and send all feedback together to avoid extra rounds.'],
      ['Do you edit videos for businesses outside Delhi NCR?', 'Yes. Orizova Digital works remotely with businesses across India — you share footage on Google Drive and we deliver final files online.'],
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'ai-video-ads-real-estate-india',
    title: 'How Real Estate Developers Use AI Videos: Formats, Examples and the Rules (2026)',
    category: 'AI Video',
    date: '2026-12-05',
    readMins: 9,
    chips: ['AI Video', 'Real Estate', '9 min read', 'India'],
    excerpt: 'A practical guide to how builders, developers and plot sellers in India use AI videos in their marketing — the formats, what to show, how to stay honest and RERA-compliant, and how to turn views into site visits.',
    intro: [
      'Real estate sells on trust and visuals. Buyers want to see the project, the location and the people behind it before they call. Shooting a fresh video for every project, offer and language is slow and expensive — which is why more developers and plot sellers in India now use AI-made video ads alongside real site footage. Video is one part of a wider [lead generation system for property](/blog/real-estate-lead-generation-india).',
      'This guide explains how real estate developers use AI videos today: the formats that work, what an AI property video should and should not show, the compliance points to keep in mind, and how to connect a video to enquiries that turn into site visits. Marketing property in the UAE? Permit rules differ there; see [AI property ads for Dubai](/ai-video-ads-dubai-real-estate). If you want us to make them for your project, see our [AI video ads for real estate](/services/ai-video-ads-real-estate) service.',
    ],
    sections: [
      {
        h2: 'Formats that work for property ads',
        bullets: [
          '**AI presenter ads** — a presenter explains the project, location advantages and offer in Hindi, English or a regional language, in front of project visuals.',
          '**Project walkthroughs** — a guided look at the elevation, amenities and layout built from renders, plans and real photos.',
          '**Location explainers** — distances to highways, schools, hospitals and job hubs shown on maps and graphics.',
          '**Offer and launch reels** — short, punchy videos for a launch, a price window or a site-visit weekend.',
          '**Multiple hooks for testing** — the same ad opening with price, location or lifestyle, to learn what your buyers respond to.',
        ],
        after: [
          'You can see AI presenter and walkthrough ads we made for real-estate projects in Hyderabad on our [AI video samples](/ai-video-samples) page, and how we produce them on [AI video ads for real estate](/services/ai-video-ads-real-estate).',
        ],
      },
      {
        h2: 'Why AI video suits real-estate marketing',
        table: {
          caption: 'AI video vs a traditional shoot for property ads',
          head: ['Need', 'AI video', 'Traditional shoot'],
          rows: [
            ['Project still under construction', 'Works from renders, plans and photos', 'Little to film yet'],
            ['Several languages', 'Versions from one script', 'A new shoot or dubbing for each'],
            ['Many hooks for ad testing', 'Quick to produce several', 'Costly to re-shoot'],
            ['Showing the real site and team', 'Should be combined with real footage', 'Best for proof and trust'],
          ],
        },
        after: [
          'The strongest campaigns use both: AI video to test messages quickly, then real site footage, possession photos and walk-through videos to prove it. The ad also needs a page that answers price, location and RERA questions, which is what our [websites for builders and property projects](/services/real-estate-website-development) do. See [AI video vs a traditional shoot](/blog/ai-video-vs-traditional-video-shoot).',
        ],
      },
      {
        h2: 'Stay honest and compliant',
        bullets: [
          '**Show the RERA registration number** of a registered project in your ads and landing page, along with the RERA website, as your state’s rules require.',
          '**Don’t show what isn’t promised.** Amenities, views and finishes in the video should match the brochure and agreement — label artist’s impressions as such.',
          '**Keep prices and offers accurate**, with the conditions that apply, and update ads when the offer ends.',
          '**Don’t present an AI presenter as a real customer or resident.** Presenter-led explainers are fine; fake testimonials are not.',
          '**Follow Meta’s housing ad rules** — housing ads in many regions have limits on targeting by age, gender and narrow locations, so plan audiences accordingly.',
        ],
        tip: {
          tone: 'warn',
          title: 'Check with your legal team',
          text: 'Advertising rules for real estate differ by state and change over time. Have the final ad copy, disclaimers and RERA details checked before you launch.',
        },
      },
      {
        h2: 'From views to site visits',
        steps: [
          { title: 'One project, one clear offer', text: 'Each ad should promote one project and one action — a site visit, a brochure or a call.' },
          { title: 'Qualify the enquiry', text: 'Ask budget, preferred configuration and timeline in the lead form or WhatsApp chat so your sales team calls the right people first.' },
          { title: 'Reply within minutes', text: 'Property buyers enquire with several developers at once. The first to call back usually gets the site visit.' },
          { title: 'Retarget interested viewers', text: 'Show walkthroughs and location videos to people who watched most of the first ad.' },
          { title: 'Measure site visits, not just leads', text: 'Track how many enquiries became visits and bookings, and shift budget to the ads that produce them.' },
        ],
        after: [
          'For the ad side, see [real-estate leads from Facebook and Instagram ads](/blog/real-estate-leads-meta-ads) and [what Meta ads cost in India](/blog/meta-ads-cost-india).',
        ],
      },
      {
        h2: 'AI real-estate ads by Orizova Digital',
        paras: [
          'Orizova Digital makes [AI video ads](/services/ai-video-production) — presenter ads, project walkthroughs and location explainers — for builders, developers and plot sellers across India, and can run them as [Meta ads](/services/meta-ads) with qualifying questions and WhatsApp follow-up. See our [real-estate marketing](/industries/real-estate) work, then [share your project brochure on WhatsApp](/contact) for sample hooks and a quote.',
        ],
      },
    ],
    faqs: [
      ['Can AI video be used for real-estate ads in India?', 'Yes. AI presenter ads, walkthroughs from renders and location explainers are widely used on Instagram and Facebook. Keep the content accurate to the brochure, label artist’s impressions, and show the project’s RERA details as required.'],
      ['Do I still need real site footage?', 'Yes, for trust. Use AI video to test messages and languages quickly, and real site, construction-progress and possession footage to prove the project is real.'],
      ['Can AI ads be made in Hindi and regional languages?', 'Yes. One script can be produced in several languages, which makes it easier to reach buyers in different markets.'],
      ['What should a real-estate ad ask the buyer?', 'Budget, preferred configuration or plot size, and when they plan to buy — so your sales team can prioritise serious buyers.'],
      ['Does Orizova Digital work with developers outside Delhi NCR?', 'Yes. We make AI real-estate ads for projects across India and work remotely on WhatsApp, calls and shared folders.'],
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'website-development-cost-india',
    title: 'Website Development Cost in India (2026): What Decides the Price',
    category: 'Websites',
    date: '2026-12-05',
    readMins: 9,
    chips: ['Websites', '9 min read', 'Cost', 'India'],
    excerpt: 'Why website quotes in India range so widely, what you pay for in a business website, online store or custom web app, the yearly costs people forget, and how to compare quotes fairly.',
    intro: [
      'Website quotes in India can differ by ten times for what sounds like the same job. One agency quotes for a template with your logo; another quotes for a site planned around how your customers search, built to load fast on a phone and set up to bring enquiries.',
      'This guide breaks down what decides the cost of a website in India, the yearly costs that are easy to forget, and the questions to ask so you can compare quotes on what you actually get.',
    ],
    sections: [
      {
        h2: 'Quick answer: typical website prices in India (2026)',
        table: {
          caption: 'Website development cost in India (2026, published estimates)',
          head: ['Type of website', 'Typical range', 'What you usually get'],
          rows: [
            ['Small business website (5–15 pages)', '₹10,000 – ₹80,000', 'Template or light custom design, contact form, WhatsApp, basic SEO'],
            ['Professional custom website (10–20 pages)', '₹80,000 – ₹1,50,000', 'Custom design, a page per service, content writing, schema, tracking'],
            ['Clinic or doctor website', '₹15,000 – ₹1,50,000', 'Doctor profiles, treatment pages, booking — see [clinic website cost](/blog/doctor-clinic-website-cost-india)'],
            ['Basic online store', '₹15,000 – ₹50,000', 'Template or store builder with payments and a small catalogue'],
            ['Agency-built online store', '₹1,50,000 – ₹4,00,000+', 'Custom design, payments, shipping, inventory'],
            ['Custom web app or portal', '₹2,50,000 – ₹10,00,000+', 'Logins, bookings, dashboards, integrations'],
          ],
          note: 'Sources: Hostinger’s [website cost guide](https://www.hostinger.com/in/tutorials/website-cost) and [ecommerce cost guide](https://www.hostinger.com/in/tutorials/ecommerce-website-cost/) for India (2026); the clinic range is from the sources in our clinic guide. These are market estimates, not Orizova’s prices.',
        },
        after: [
          '**Yearly costs on top:** domain renewal (about ₹500–₹1,500), hosting (about ₹2,000–₹8,000) and optional maintenance (about ₹1,500–₹10,000 a year), according to the same Hostinger guide. The rest of this guide explains what moves a quote up or down.',
        ],
      },
      {
        h2: 'The main types of website',
        table: {
          caption: 'Types of website and what drives their cost',
          head: ['Type', 'Typical use', 'What drives the cost'],
          rows: [
            ['Business website (5–15 pages)', 'Services, clinics, consultants, local businesses', 'Number of pages, custom design, content writing, SEO setup'],
            ['Landing page', 'Ad campaigns and single offers', 'Design for conversion, speed, form and WhatsApp tracking'],
            ['Online store', 'Selling products across India', 'Number of products, payments, COD, shipping, platform fees'],
            ['Custom web app / portal', 'Bookings, dashboards, logins, workflows', 'Features, user roles, integrations, testing'],
          ],
        },
        after: [
          'Choosing between Shopify, WooCommerce and a custom store? See [Shopify vs WooCommerce vs custom](/blog/shopify-vs-woocommerce-vs-custom-website-india).',
        ],
      },
      {
        h2: 'What actually decides the price',
        bullets: [
          '**Custom design or template.** A design made for your brand takes longer than changing colours on a theme.',
          '**Content.** Who writes the page text and sources photos — this is often the biggest hidden job.',
          '**Number of pages.** Separate pages for each service and area help SEO, and each needs content.',
          '**Features.** Booking, payments, calculators, multiple languages, logins and integrations each add work.',
          '**Speed and mobile quality.** Most visitors are on phones; a site built to load fast takes more care.',
          '**SEO setup.** Titles, descriptions, schema, sitemap, Search Console and Google Business Profile links.',
          '**Tracking.** Call, WhatsApp and form tracking so you know which pages bring enquiries.',
        ],
      },
      {
        h2: 'Yearly costs to budget for',
        bullets: [
          '**Domain name** — renewed every year, in your name.',
          '**Hosting** — depends on the platform and traffic.',
          '**Platform or app subscriptions** — for example, store platforms and paid plugins.',
          '**Maintenance** — updates, backups, security fixes and small content changes.',
          '**Marketing** — SEO, Google Business Profile and ads, which bring the visitors.',
        ],
        tip: {
          tone: 'tip',
          title: 'Keep ownership in your name',
          text: 'Your domain, hosting, Google accounts and website files should be in your name, with logins shared with you. It protects you if you ever change agencies.',
        },
      },
      {
        h2: 'How to compare website quotes',
        steps: [
          { title: 'Ask for an itemised quote', text: 'Pages, design, content, features, SEO setup, revisions and timeline — listed separately.' },
          { title: 'Check who writes the content', text: 'If you have to write every page yourself, factor in that time.' },
          { title: 'Open sites they built on your phone', text: 'Do they load quickly? Is it easy to call or WhatsApp? That is what your customers will feel.' },
          { title: 'Ask what happens after launch', text: 'Support period, maintenance cost and how quickly small changes are made.' },
          { title: 'Confirm ownership', text: 'Domain, hosting and code in your name, with all logins handed over.' },
        ],
        after: [
          'Already have a site that gets visits but no calls? Read [15 fixes for a website with no enquiries](/blog/website-visitors-but-no-enquiries). Local guides: [Delhi NCR](/blog/website-cost-in-delhi-ncr) and [Chandigarh](/blog/website-development-cost-chandigarh).',
        ],
      },
      {
        h2: 'Websites by Orizova Digital',
        paras: [
          'Orizova Digital builds [fast, mobile-first business websites, landing pages and online stores](/services/website-development) for businesses across India, with SEO setup, WhatsApp and call tracking included — and the domain and accounts stay in your name. See [our projects](/portfolio), then [tell us what you need](/contact) for a fixed, itemised quote.',
        ],
      },
    ],
    faqs: [
      ['How much does a website cost in India?', '[Hostinger’s 2026 guide](https://www.hostinger.com/in/tutorials/website-cost) puts a small business website at about ₹10,000–₹80,000, a professional custom site at ₹80,000–₹1.5 lakh and an agency-built online store at ₹1.5 lakh upwards. The type of site, design, number of pages, content and features decide where you fall — ask for an itemised, fixed quote.'],
      ['What yearly costs come after the website is built?', 'Domain renewal, hosting, any platform or plugin subscriptions and maintenance. Marketing such as SEO or ads is separate.'],
      ['Is a cheap template website enough?', 'For a simple online presence it can be. If you want the site to rank on Google and bring enquiries, you need proper pages for each service, fast loading and tracking — which takes more work.'],
      ['How long does it take to build a website?', 'A small business website usually takes a few weeks, mostly depending on how quickly content and feedback arrive. Online stores and custom apps take longer.'],
      ['Do you build websites for businesses outside Delhi NCR?', 'Yes. Orizova Digital builds websites for businesses across India and works remotely on calls, WhatsApp and video meetings.'],
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'get-customers-from-instagram-local-business',
    title: 'How to Get Customers from Instagram for a Local Business in India (2026)',
    category: 'Marketing',
    date: '2026-12-05',
    readMins: 8,
    chips: ['Instagram', '8 min read', 'Leads', 'Local business'],
    excerpt: 'A practical system for turning Instagram into calls, WhatsApp chats and walk-ins: set up the profile to convert, post reels that answer buyers’ questions, reply fast, and add ads only when the basics work.',
    intro: [
      'Plenty of local businesses post on Instagram every week and still get no customers from it. Usually the problem is not the number of posts — it is that the profile doesn’t make it easy to enquire, the content doesn’t answer what buyers want to know, and messages are answered hours later.',
      'Here is a simple system for clinics, salons, restaurants, coaching institutes, showrooms and service businesses to turn Instagram into enquiries.',
    ],
    sections: [
      {
        h2: 'Step 1: Make the profile easy to act on',
        bullets: [
          '**Name field with what you do and where** — e.g. “Skin Clinic in Indirapuram”, not just the brand name.',
          '**Bio that answers who it’s for, what you offer and how to book.**',
          '**Contact buttons** — call, WhatsApp and directions switched on.',
          '**Highlights as a mini-website** — services, prices or menu, reviews, location, FAQs.',
          '**One link that goes to a page built for enquiries**, not just your homepage.',
        ],
      },
      {
        h2: 'Step 2: Post content that answers buyers’ questions',
        paras: [
          'People follow a business on Instagram to decide whether to trust it. Content that helps them decide brings enquiries; greetings and quotes rarely do. A consistent [visual identity](/services/branding-designing) also helps people recognise your posts.',
        ],
        bullets: [
          '**Show the result** — before/after (where allowed), finished work, happy customers who agreed to be filmed.',
          '**Show the people** — the owner, doctor, trainer or chef explaining something useful.',
          '**Answer common questions** — price ranges, process, timing, what to expect on the first visit.',
          '**Show the place** — the shop, clinic or site, so first-time visitors feel familiar.',
          '**Make one clear offer at a time** — and say exactly how to claim it.',
        ],
        after: [
          'Need ideas? See [30 Instagram content ideas for restaurants and cafes](/blog/instagram-ideas-restaurants-cafes) — most work for any local business. Clinics should use our [healthcare-specific list](/blog/instagram-ideas-for-clinics) instead, because NMC rules apply.',
        ],
      },
      {
        h2: 'Step 3: Reply fast and track enquiries',
        steps: [
          { title: 'Answer DMs and comments within the hour', text: 'People message several businesses. The first useful reply usually wins.' },
          { title: 'Use saved replies', text: 'Ready answers for price, location and timings save time and keep replies consistent.' },
          { title: 'Move serious chats to WhatsApp or a call', text: 'It is easier to share details, send location and follow up.' },
          { title: 'Ask every new customer how they found you', text: 'Count the ones who say Instagram — that is the number that matters, not likes.' },
        ],
      },
      {
        h2: 'Step 4: Add ads when the basics work',
        paras: [
          'Organic posts reach people who already follow you. To reach new people nearby, run Instagram and Facebook ads targeted around your location — starting with your best-performing reel and a click-to-WhatsApp or lead-form objective. Our [WhatsApp ads guide](/blog/click-to-whatsapp-ads-india) covers the set-up. See [what Meta ads cost in India](/blog/meta-ads-cost-india) to plan a budget.',
        ],
        tip: {
          tone: 'tip',
          title: 'Fix the profile before spending on ads',
          text: 'Ads send people to your profile or WhatsApp. If the profile looks inactive or replies are slow, you pay for clicks that never become customers.',
        },
      },
      {
        h2: 'Let us run it for you',
        paras: [
          'Orizova Digital manages [Instagram and Facebook for local businesses](/services/social-media-marketing) across India — content plan, reels, posts, stories, captions, posting and replies, with [Meta ads](/services/meta-ads) when you want faster growth. Our monthly plans:',
        ],
        table: {
          caption: 'Orizova Digital social media management plans (per month)',
          head: ['Plan', 'Includes every month'],
          rows: socialPlans.map((p) => [p.name, p.items.slice(0, 3).join(', ')]),
        },
        after: ['[Message us on WhatsApp](/contact) for a free review of your Instagram profile.'],
      },
    ],
    faqs: [
      ['Can a local business get customers from Instagram without ads?', 'Yes, with a profile that makes it easy to enquire, reels that answer buyers’ questions and fast replies — but growth is slower. Ads targeted around your location speed it up.'],
      ['How often should a local business post on Instagram?', 'Consistency matters more than volume. A few useful reels and posts every week, with daily stories, works better than daily low-effort posts.'],
      ['What kind of reels bring enquiries?', 'Reels that show results, the people behind the business, the place, and clear answers to common questions — each ending with how to book or enquire.'],
      ['How do I know if Instagram is bringing customers?', 'Count DMs, WhatsApp chats and calls that mention Instagram, and ask new customers how they found you. Likes alone don’t tell you.'],
      ['How much does Instagram management cost?', 'It depends on how many reels, posts and stories you need each month and whether replies are included. Orizova Digital gives a fixed monthly quote; ad budget is separate and paid to Meta.'],
    ],
  },
];

export default postsG;
