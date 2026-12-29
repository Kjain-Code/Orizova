// Long-form copy for every /services/<slug> page.
// Rules: original writing, no invented numbers, prices, clients or results.
// Inline links use [text](/path). Block types are rendered by ContentBlocks.

import aiVideoPages from './aiVideoPages';
import socialPages from './socialPages';
import clinicWebsitePage from './clinicWebsitePage';
import realEstatePages from './realEstatePages';

const servicePages = {
  /* ------------------------------------------------------------------ */
  'website-development': {
    banner: 'Fast, mobile-first business websites, landing pages, online stores and web apps for businesses that want enquiries — from metro cities to smaller towns.',
    intro: {
      h2: 'See what we have built before you decide',
      paras: [
        'Any agency can say it builds good websites. This page shows ours instead: five real projects, what was built for each one, the technology it runs on where we can confirm it, and exactly what you receive when the work is finished.',
        'Orizova Digital plans, designs and codes websites for companies across India. The work is done remotely over calls and WhatsApp, by one team from the first page plan to the final handover.',
      ],
    },
    blocks: [
      {
        type: 'cards',
        tag: 'Real projects',
        h2: 'Five websites we built, and what went into each',
        items: [
          { title: 'Morphic Spaces: architecture studio', desc: 'The studio wanted the architecture to speak first. We built a full-screen image hero, a services menu and project pages for residential, commercial and hospitality work. **Runs on:** Next.js, hosted on Vercel.', to: '/portfolio/morphic-spaces', cta: 'Read the Morphic Spaces project' },
          { title: 'Ganesh Creation: wedding photography', desc: 'Couples browse by the kind of shoot they are planning, so the gallery filters by category. An animated opening and a team section complete the site. **Runs on:** React, hosted on Vercel.', to: '/portfolio/ganesh-creation', cta: 'Read the Ganesh Creation project' },
          { title: 'FPS Subtitle: film localisation', desc: 'A subtitling and translation studio needed to show its languages at a glance. The headline rotates through several scripts, followed by a page structure for studio and production clients. **Runs on:** React with Vite, hosted on Vercel.', to: '/portfolio/fps-subtitle', cta: 'Read the FPS Subtitle project' },
          { title: 'WIPO Group: investment portal', desc: 'More of a product than a brochure: a wallet dashboard, property listings and a screen for trading fractional units, laid out to stay readable on a phone.', to: '/portfolio/wipo-group', cta: 'Read the WIPO Group project' },
          { title: 'Orizova Digital: this website', desc: 'Every page is turned into plain HTML before it is published, so Google and visitors on slow connections get the full text at once. **Runs on:** React, pre-rendered, hosted on Vercel.', to: '/portfolio/orizova-digital', cta: 'Read how we built this site' },
        ],
      },
      {
        type: 'prose',
        tag: 'Technology',
        h2: 'Custom code, WordPress or Shopify: how we choose',
        paras: ['We start from who will update the site and what it has to do. The platform follows from that:'],
        table: {
          caption: 'Which website technology suits which business',
          head: ['Option', 'Choose it when', 'Think twice when'],
          rows: [
            ['Next.js or React (custom code)', 'Speed, design freedom or special features matter, and content changes are occasional', 'Your staff will add pages every week without a developer'],
            ['WordPress', 'You publish articles or edit pages often and want a familiar editor', 'Nobody will look after updates to the theme and plugins'],
            ['Shopify', 'You sell products and want hosting, checkout and security handled for you', 'You need unusual pricing rules or want no monthly platform fee'],
            ['WooCommerce', 'You already use WordPress and want control over the store', 'You do not want to manage hosting and updates'],
            ['Custom web app', 'People log in, book, pay or see their own data', 'A normal website with a good form would do the job'],
          ],
        },
        after: ['Selling online? Compare the store options in detail on our [e-commerce development](/services/ecommerce-solutions) page. Need logins or a phone app? See [app development](/services/app-development).'],
      },
      {
        type: 'prose',
        tag: 'Quality checks',
        h2: 'What we check before a site goes live',
        paras: ['A site is ready when it passes this list, not when the design looks finished:'],
        bullets: [
          'Every form, call button and WhatsApp link is tested from a real phone',
          'Each page has its own title, description, main heading and canonical address',
          'Images are resized and compressed, and pages are run through Google PageSpeed Insights',
          'The sitemap is submitted in Search Console and private pages stay out of it',
          'Analytics and the Meta Pixel record enquiries, not only visits',
          'Old addresses redirect to the new ones when we replace an existing site',
          'The layout holds up on small phones, tablets and wide screens',
        ],
      },
      {
        type: 'process',
        h2: 'How a website project runs',
        steps: [
          { title: 'Brief', desc: 'You tell us who your customers are, what they ask and which sites you like. We reply with a page list and a fixed written quote.' },
          { title: 'Page plan', desc: 'Each page gets one job and one main topic. You see the full plan, and the list of photos and facts we need, before any design starts.' },
          { title: 'Design', desc: 'You review the home page and one inner page first. Changes are cheap here, so this is where we take most of your feedback.' },
          { title: 'Build', desc: 'We code the approved design on a private preview link. You can open it on your own phone while the work is going on.' },
          { title: 'Launch', desc: 'We connect the domain, run the checks above, submit the sitemap and watch the first enquiries come through correctly.' },
        ],
      },
      {
        type: 'prose',
        tag: 'Ownership',
        h2: 'What you own, and what we hand over',
        paras: ['Many businesses discover too late that their domain or website sits in someone else’s account. We set things up in your name and hand over each item on this list:'],
        table: {
          caption: 'Website handover checklist',
          head: ['Item', 'What you receive'],
          rows: [
            ['Domain name', 'Registered to you, with the registrar login'],
            ['Hosting', 'An account in your name, or a transfer to it'],
            ['Website files', 'The code for a custom site, or full admin access for WordPress and Shopify'],
            ['Google accounts', 'Owner access to Analytics, Search Console and your Business Profile'],
            ['Meta Pixel', 'Set up inside your own business account'],
            ['Content and images', 'The final text and the images made for your site'],
            ['Walkthrough', 'A short session on editing pages and reading enquiries'],
          ],
        },
        after: ['You can move to another developer whenever you like. If you want us to stay, updates, backups and small changes can go into a separate support plan.'],
      },
      {
        type: 'prose',
        tag: 'Design and development',
        h2: 'Website design company or web development company?',
        paras: [
          'People search for both, and usually need both. A website designer decides how each page looks and what it says. A web developer builds it so it loads quickly, works on every phone and sends you the enquiry. At Orizova Digital one team does the two together, so nothing is lost between them.',
          'If you run a small business, you may not need a large site at all. Five good pages, a WhatsApp button and a complete Google listing are a sensible beginning.',
        ],
      },
      {
        type: 'prose',
        tag: 'Pricing',
        h2: 'What affects the cost of a website?',
        paras: [
          'Two quotes for “a website” can describe very different work. These are the questions that move the figure, so it helps to answer them first:',
        ],
        bullets: [
          'How many different page designs are needed, not only how many pages?',
          'Who writes the text and supplies the photos?',
          'Will visitors book, pay or log in?',
          'Does it need Hindi, English or both?',
          'Is there an old site whose rankings must be protected?',
        ],
      },
      {
        type: 'prose',
        tag: 'Typical prices',
        h2: 'How much does a website cost in India?',
        paras: ['These are published market estimates for India in 2026, so you know what to expect:'],
        table: {
          caption: 'Website prices in India (2026, published estimates)',
          head: ['Type of website', 'Published range', 'Good for'],
          rows: [
            ['Small business website (5–15 pages)', '₹10,000 – ₹80,000', 'Local services, consultants, shops'],
            ['Professional custom website (10–20 pages)', '₹80,000 – ₹1,50,000', 'Businesses that want to rank and get enquiries'],
            ['Clinic / doctor website', '₹15,000 – ₹1,50,000', 'Doctor profiles, treatments, booking — see [clinic websites](/services/clinic-website-development)'],
            ['Agency-built online store', '₹1,50,000 – ₹4,00,000+', 'Shopify, WooCommerce or custom stores'],
            ['Custom web app or portal', '₹2,50,000 – ₹10,00,000+', 'Bookings, dashboards, logins, workflows'],
          ],
          note: 'Sources: [Hostinger’s website cost guide for India](https://www.hostinger.com/in/tutorials/website-cost) and, for clinics, [Codingclave](https://codingclave.com/guides/homeopathy-doctor-website-cost-india-2026). Not Orizova Digital’s price list. We give a fixed, itemised quote after a short call.',
        },
        after: ['Read [website development cost in India](/blog/website-development-cost-india) for the full breakdown, or [what a website costs in Delhi NCR](/blog/website-cost-in-delhi-ncr).'],
      },
      {
        type: 'prose',
        tag: 'Related pages',
        h2: 'Need something more specific?',
        paras: [
          'Some businesses need their own kind of site. We have separate pages for [clinic and doctor websites](/services/clinic-website-development), [builder and property project websites](/services/real-estate-website-development) and [portfolios for architects and interior designers](/industries/architects).',
          'If most of your customers are in one city, start with the local page instead, such as [Delhi](/locations/delhi/website-development), [Noida](/locations/noida/website-development), [Chandigarh](/locations/chandigarh/website-development) or [Bengaluru](/locations/bengaluru/website-development). [All the cities we cover](/locations) are listed in one place.',
          'For the technical side, Google’s [Search Central documentation](https://developers.google.com/search/docs) and its [Core Web Vitals guidance](https://web.dev/articles/vitals) are the references we build against.',
        ],
      },
      {
        type: 'faq',
        faqs: [
          ['Can I see websites you have already made?', 'Yes. The five projects at the top of this page link to their own write-ups, and our [portfolio](/portfolio) has the live links where the client’s site is online.'],
          ['I am looking for a website designer near me. Do you work in my city?', 'We work from Delhi NCR with businesses across India. Planning, design approval and training happen on calls and WhatsApp, so you do not need to visit. We have [local pages for many cities](/locations), including [Mumbai](/locations/mumbai/website-development), [Kolkata](/locations/kolkata/website-development) and [Coimbatore](/locations/coimbatore/website-development).'],
          ['Which technology will you use for my website?', 'It depends on who updates it. Custom sites are usually built with Next.js or React. We suggest WordPress when your team edits often, and Shopify or WooCommerce for stores.'],
          ['How long does it take to build a website?', 'A focused business website usually takes a few weeks once your text and photos are ready. Stores, portals and larger sites are split into stages with their own dates.'],
          ['What do you need from me to begin?', 'Your logo, contact details, a list of services, any photos you have and two or three sites you like. We can write the page text from a call, and you approve it before launch.'],
          ['Can you redesign my existing website without losing rankings?', 'We plan for it. Old addresses are matched to new ones, pages that already bring visitors keep their content, and redirects go live on the same day as the new site. Some movement in rankings is normal after a redesign.'],
          ['Who owns the website and domain?', 'You do. The domain, hosting and files are in your name or transferred to you, as shown in the handover checklist above.'],
          ['Can I get a website in Hindi?', 'Yes, in Hindi, English or both.'],
          ['What happens after launch?', 'You can run the site yourself after the walkthrough, or take a support plan for updates, backups and small changes. For rankings, see our [SEO services](/services/seo).'],
          ['How much does a website cost in India?', '[Hostinger’s 2026 guide](https://www.hostinger.com/in/tutorials/website-cost) puts a small business website at about ₹10,000–₹80,000, a professional custom site at ₹80,000–₹1.5 lakh and an agency-built online store at ₹1.5 lakh upwards. You get a fixed, itemised quote from us after a short call.'],
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  'ecommerce-solutions': {
    banner: 'Shopify, WooCommerce and custom online stores with secure payments, smooth checkout and mobile-first product pages — for D2C brands and retailers across India.',
    intro: {
      h2: 'An online store that is easy to buy from',
      paras: [
        'Selling online is not just about listing products. Customers leave when the store is slow, the checkout asks too many questions, or they cannot find delivery and return information. We build stores that remove that friction — clear product pages, quick checkout, reliable payment gateways and order flows your team can actually manage.',
        'Whether you are a boutique in Delhi moving online, a Noida D2C brand scaling up, or a manufacturer adding direct sales, we help you choose the right platform and set it up properly the first time.',
      ],
    },
    blocks: [
      {
        type: 'cards',
        tag: 'Platforms',
        h2: 'Choosing the right e-commerce platform',
        items: [
          { title: 'Shopify', desc: 'Fast to launch, reliable hosting, huge app ecosystem. A good fit for most D2C brands that want to focus on selling rather than servers.' },
          { title: 'WooCommerce (WordPress)', desc: 'Flexible and cost-effective if you already use WordPress or want full control over content and plugins.' },
          { title: 'Custom store', desc: 'For unusual pricing, B2B ordering, subscriptions or integrations that off-the-shelf platforms cannot handle well.' },
        ],
      },
      {
        type: 'prose',
        tag: 'What is included',
        h2: 'Everything a new store needs',
        bullets: [
          'Store design and mobile-first product, collection and cart pages',
          'Payment gateway integration (for example Razorpay, PayU, Stripe or Cashfree) and cash-on-delivery rules',
          'Shipping, GST and tax settings, plus courier integration where needed',
          'Product upload and catalogue structure (categories, filters, variants)',
          'Order, inventory and customer management training',
          'Store SEO: product schema, clean URLs, sitemap and fast images',
          'Meta Pixel, Conversions API and Google Analytics e-commerce tracking',
          'Policy pages: shipping, returns, privacy and terms',
        ],
      },
      {
        type: 'process',
        h2: 'How we launch your store',
        steps: [
          { title: 'Plan', desc: 'Catalogue size, payment and shipping rules, and the platform that fits.' },
          { title: 'Design', desc: 'Homepage, collection, product and cart designs focused on trust and speed.' },
          { title: 'Build & integrate', desc: 'Payments, shipping, tracking, apps and product upload.' },
          { title: 'Test orders', desc: 'Real test transactions on phone and desktop before launch.' },
          { title: 'Launch & grow', desc: 'Go live, then grow sales with [Meta Ads](/services/meta-ads) and [Google Ads](/services/google-ads).' },
        ],
      },
      {
        type: 'prose',
        tag: 'Pricing',
        h2: 'What affects the cost of an e-commerce website?',
        bullets: [
          'Platform choice and paid themes or apps',
          'Number of products and whether we upload them',
          'Custom features such as subscriptions, wholesale pricing or product builders',
          'Integrations with ERP, inventory, courier or marketplace systems',
          'Ongoing store management and marketing',
        ],
      },
      {
        type: 'prose',
        tag: 'Before you start',
        h2: 'What to keep ready before we build the store',
        paras: ['Stores are usually delayed by missing information, not by coding. Collect these first and the build moves quickly:'],
        table: {
          caption: 'Checklist for a new online store',
          head: ['What we need', 'Why it matters'],
          rows: [
            ['Product sheet: name, price, stock, sizes or colours, weight', 'Weight decides courier charges, and variants decide how the product page works'],
            ['Photos of every product on a plain background, plus one in use', 'Shoppers cannot touch the product, so photos do the selling'],
            ['Business bank account and tax details', 'Payment gateways verify these before they release your money'],
            ['Delivery areas, charges and usual dispatch time', 'Unclear delivery costs are a common reason people leave at checkout'],
            ['Return, exchange and cash-on-delivery rules', 'They must be written down before the first dispute, not after it'],
            ['One person who will pack and answer orders', 'The store needs an owner on your side from day one'],
          ],
        },
        after: [
          'Do not have product videos? We can make [AI product videos](/services/ai-product-videos) from good photos.',
          'Our portfolio today is mostly business, studio and portal websites rather than online stores. You can see those on the [website development](/services/website-development) page, and we will tell you plainly which parts of your store are new ground.',
        ],
      },
      {
        type: 'faq',
        faqs: [
          ['Shopify or WooCommerce — which is better for my business?', 'Shopify is usually simpler to run and scale; WooCommerce gives more control and lower platform fees if you are comfortable with WordPress. We recommend one after seeing your catalogue and budget.'],
          ['Can you migrate my existing store?', 'Yes. We migrate products, customers and orders where the platforms allow it, and redirect old URLs to protect your search traffic.'],
          ['Can I sell on Amazon or Flipkart as well?', 'Your website and marketplaces can work together. We focus on your own store and can connect inventory tools that sync with marketplaces.'],
          ['Will customers be able to pay by UPI and cards?', 'Yes. Indian payment gateways support UPI, cards, net banking and wallets; we set up and test the one you choose.'],
          ['How do I get sales after launch?', 'Most stores combine product-led Meta ads, Google Shopping/Performance Max and SEO for collection pages. We can manage this after launch.'],
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  'app-development': {
    banner: 'Android, iOS and cross-platform apps (React Native / Flutter) with the admin panel and website that go with them — for startups and businesses across India.',
    intro: {
      h2: 'Apps that solve one problem really well',
      paras: [
        'A successful app starts with a clear answer to "why would someone open this every week?" Before writing code, we help you define the core user journey, the features that matter for version one, and what can wait. That keeps the first release focused, affordable and faster to market.',
        'We build cross-platform apps with React Native or Flutter so one codebase runs on both Android and iOS, and native apps when the product needs it. The admin panel, backend APIs and marketing website can be built alongside the app.',
      ],
    },
    blocks: [
      {
        type: 'cards',
        tag: 'What we build',
        h2: 'Apps and products we develop',
        items: [
          { title: 'Booking & appointment apps', desc: 'For clinics, salons, studios and service businesses.' },
          { title: 'Customer & loyalty apps', desc: 'Ordering, rewards and offers for restaurants, cafes and retail.' },
          { title: 'Field & team apps', desc: 'Internal apps for sales teams, deliveries, attendance and reporting.' },
          { title: 'Startup MVPs', desc: 'A lean first version to test your idea with real users.' },
          { title: 'Admin panels & dashboards', desc: 'Web dashboards to manage users, content, orders and reports.' },
          { title: 'App UI/UX design', desc: 'Wireframes, prototypes and polished screens before development.' },
        ],
      },
      {
        type: 'process',
        h2: 'How an app project runs',
        steps: [
          { title: 'Scope', desc: 'User journeys, must-have features and a clear version-one list.' },
          { title: 'Design & prototype', desc: 'Clickable screens you can test with real users before development.' },
          { title: 'Build in sprints', desc: 'Regular builds you can install and review on your own phone.' },
          { title: 'Test & publish', desc: 'Device testing, then Play Store and App Store submission.' },
          { title: 'Support & iterate', desc: 'Bug fixes, updates and new features based on user feedback.' },
        ],
      },
      {
        type: 'prose',
        tag: 'Pricing',
        h2: 'What affects the cost of an app?',
        bullets: [
          'Number of screens and user roles (customer, admin, staff)',
          'Native vs. cross-platform development',
          'Backend complexity: payments, maps, chat, notifications, integrations',
          'Design depth and animation',
          'Store publishing, maintenance and hosting',
        ],
      },
      {
        type: 'prose',
        tag: 'Before you build',
        h2: 'Do you need an app, or a better website?',
        paras: [
          'Many businesses ask for an app when a fast [mobile website](/services/website-development) or a WhatsApp flow would serve customers better. Apps make sense when people will use them repeatedly — booking regularly, tracking orders, earning loyalty points or doing their job in the field. For a one-time enquiry or occasional purchase, a mobile-first website is cheaper to build, easier to find on Google and needs no download.',
          'We will tell you honestly which one fits. If an app is right, we usually recommend starting with a focused version one, measuring how people use it, and then adding features based on real behaviour rather than guesses.',
        ],
      },
      {
        type: 'prose',
        tag: 'Publishing',
        h2: 'What the Play Store and App Store ask for',
        paras: ['Store approval takes planning of its own. We prepare the listing with you, but these accounts belong to your business:'],
        table: {
          caption: 'App store requirements to plan for',
          head: ['Step', 'Google Play', 'Apple App Store'],
          rows: [
            ['Developer account', 'One-time US$25 registration fee', 'Yearly membership of the Apple Developer Program'],
            ['Testing first', 'New personal accounts need a closed test with at least 12 testers for 14 days', 'Beta builds are shared through TestFlight'],
            ['Listing', 'Icon, screenshots, description and content rating', 'Icon, screenshots, description and age rating'],
            ['Privacy', 'Privacy policy and data safety form', 'Privacy policy and app privacy details'],
          ],
          note: 'Sources: Google Play Console Help on [registration](https://support.google.com/googleplay/android-developer/answer/6112435) and [testing requirements for new personal accounts](https://support.google.com/googleplay/android-developer/answer/14151465).',
        },
        after: ['For an example of dashboard screens we designed for the web, see the [WIPO Group portal](/portfolio/wipo-group). We have not published a mobile app case study yet, so ask us on a call how we would approach yours.'],
      },
      {
        type: 'faq',
        faqs: [
          ['Do you build for both Android and iOS?', 'Yes. With React Native or Flutter one codebase covers both; we also build native apps when performance or device features require it.'],
          ['Can you build the admin panel and website too?', 'Yes. Most apps need a web admin panel and a marketing site, and we can deliver all three together.'],
          ['Do you publish the app on the Play Store and App Store?', 'Yes, we handle the submission process using your developer accounts so the apps stay in your name.'],
          ['Will I own the source code?', 'Yes. The code is handed over to you at the end of the project.'],
          ['Can you take over an app built by someone else?', 'Often yes. We review the existing code first and tell you honestly whether to continue with it or rebuild parts.'],
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  'digital-marketing': {
    banner: 'One team for SEO, Google Ads, Meta Ads, social media and content — planned around the number of enquiries your business actually needs.',
    intro: {
      h2: 'Marketing planned backwards from your leads',
      paras: [
        'Digital marketing is not one activity; it is a mix. Some customers are already searching for what you sell — Google Ads and SEO catch them. Others do not know you exist yet — Meta and Instagram ads create that demand. Everyone checks your reviews, website and social pages before contacting you. When these pieces are planned together, each rupee works harder.',
        'Orizova Digital starts with a simple question: how many enquiries or sales do you need each month, and what is one customer worth to you? From there we choose the channels, set up tracking, and report on leads and cost per lead — not just likes and impressions.',
      ],
    },
    blocks: [
      {
        type: 'cards',
        tag: 'Channels',
        h2: 'What our digital marketing company handles for you',
        items: [
          { title: 'Meta Ads (Facebook & Instagram)', desc: 'Lead forms, WhatsApp ads and retargeting.', to: '/services/meta-ads' },
          { title: 'Google Ads', desc: 'Search, Maps, Performance Max and YouTube.', to: '/services/google-ads' },
          { title: 'Social media marketing', desc: 'Content calendars, reels and community management.', to: '/services/social-media-marketing' },
          { title: 'SEO', desc: 'Long-term rankings for the searches that bring business.', to: '/services/seo' },
          { title: 'Local SEO', desc: 'Google Maps visibility and reviews.', to: '/services/local-seo' },
          { title: 'Video editing', desc: 'Reels and ad videos that stop the scroll.', to: '/services/video-editing' },
        ],
      },
      {
        type: 'prose',
        tag: 'Approach',
        h2: 'Which channel should you start with?',
        paras: [
          '**If people already search for your service** ("dentist near me", "flat in Noida Extension", "website designer in Ghaziabad"), start with Google Ads for immediate enquiries and local SEO for the long term.',
          '**If your product is visual or new to the customer** — a cafe, a fashion label, a new residential project — Meta and Instagram ads plus regular reels usually build demand faster.',
          '**If you depend on trust** — clinics, financial advisors, architects — invest early in reviews, a strong website and helpful content, then add ads.',
          'Our comparison [Meta Ads vs Google Ads](/blog/meta-ads-vs-google-ads) explains this choice with examples.',
        ],
      },
      {
        type: 'process',
        h2: 'How a marketing engagement works',
        steps: [
          { title: 'Audit', desc: 'Website, Google Business Profile, social pages, past ads and competitors.' },
          { title: 'Plan', desc: 'Channel mix, monthly budget split, offers and the tracking we will use.' },
          { title: 'Set up', desc: 'Pixel, conversions, landing pages, lead forms and a lead sheet or CRM.' },
          { title: 'Launch & optimise', desc: 'Weekly changes to targeting, creatives and keywords based on lead quality.' },
          { title: 'Report', desc: 'A plain-language monthly report: spend, leads, cost per lead and next steps.' },
        ],
      },
      {
        type: 'prose',
        tag: 'Real result',
        h2: 'What this looks like in practice',
        paras: [
          '**39 WhatsApp enquiries in 6 days for a villa-plot project in Hyderabad.** We ran click-to-WhatsApp ads on Facebook and Instagram from 18 to 23 November 2026, with the price and location in the creative so unsuitable buyers scrolled past. The Ads Manager screenshot and the cost per enquiry are on our [case studies page](/case-studies).',
          'One campaign is not a promise. Property, clinics and retail behave differently, and so do cities. It does show the method: one clear offer, one easy way to reply, and results counted as enquiries rather than likes.',
        ],
      },
      {
        type: 'prose',
        tag: 'Pricing',
        h2: 'What affects the cost of digital marketing?',
        paras: ['There are two parts: your ad budget (paid directly to Meta or Google) and our management fee. What changes our fee:'],
        bullets: [
          'Number of channels managed',
          'How many creatives, reels or landing pages are needed each month',
          'Number of locations, products or campaigns',
          'Reporting and CRM integration requirements',
        ],
      },
      {
        type: 'faq',
        faqs: [
          ['What budget do I need for ads?', 'It depends on your city, competition and how many leads you need. We suggest a starting budget after the audit and scale up only when cost per lead is under control.'],
          ['How soon will I see results?', 'Paid ads can bring enquiries within days of launch, but the first few weeks are a learning period. SEO builds over months. We set expectations for each channel in the plan.'],
          ['Do you guarantee leads or rankings?', 'No honest agency can guarantee rankings or a fixed number of leads, because platforms and competitors change. We commit to transparent work, clear tracking and steady optimisation.'],
          ['Who owns the ad accounts and pages?', 'You do. We work inside your Meta Business account and Google Ads account with partner access.'],
          ['Can you work with my in-house team?', 'Yes. We can handle ads and strategy while your team creates content, or the other way round. If you are an agency yourself, see our [white-label partnership](/white-label-agency-partner).'],
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  'social-media-marketing': {
    banner: 'Monthly content calendars, posts, reels and community management for Instagram, Facebook, LinkedIn and YouTube — so the people who discover you see an active, trustworthy brand.',
    intro: {
      h2: 'Your social pages are your second website',
      paras: [
        'Before someone calls a clinic, books a table or messages an architect, they often check Instagram first. An inactive page with three posts from last year quietly loses you customers. A consistent page with useful posts, real faces and quick replies does the opposite — it answers questions before they are asked and makes people comfortable reaching out.',
        'Our social media management covers planning, design, captions, reel editing, posting and replying, with a monthly review of what worked. You stay in control: nothing goes live without your approval.',
      ],
    },
    blocks: [
      {
        type: 'prose',
        tag: 'What is included',
        h2: 'What our social media management covers',
        bullets: [
          'A monthly content calendar built around your offers, festivals and customer questions',
          'Designed posts and carousels in your brand style',
          'Reels and short videos edited from your footage — see [video editing](/services/video-editing)',
          'Captions, hashtags and location tags written for discovery',
          'Stories, highlights and profile optimisation (bio, links, contact buttons)',
          'Replying to comments and routing DMs to your team',
          'A monthly report: reach, engagement, profile visits, enquiries and learnings',
        ],
      },
      {
        type: 'cards',
        tag: 'Platforms',
        h2: 'Platforms we manage',
        items: [
          { title: 'Instagram', desc: 'Reels-first strategy for local discovery, food, fashion, real estate and design businesses.' },
          { title: 'Facebook', desc: 'Community, reviews and local audiences — still strong for many 30+ customer groups.' },
          { title: 'LinkedIn', desc: 'Founder and company pages for B2B services, consultants and financial professionals.' },
          { title: 'YouTube & Shorts', desc: 'Walkthroughs, explainers and testimonials that also help Google search.' },
        ],
      },
      {
        type: 'prose',
        tag: 'Organic + paid',
        h2: 'Organic posting and ads work best together',
        paras: [
          'Organic posts build trust with people who already follow you; ads put your best content in front of new people nearby. We usually recommend boosting only the posts and reels that perform well organically, and running proper lead campaigns through [Meta Ads](/services/meta-ads) when you need enquiries quickly.',
        ],
      },
      {
        type: 'process',
        h2: 'Our monthly social media process',
        steps: [
          { title: 'Brand & audience brief', desc: 'Tone of voice, visual style, offers and who you want to reach.' },
          { title: 'Calendar approval', desc: 'You review the month’s plan before anything is designed.' },
          { title: 'Shoot guidance & creation', desc: 'We tell you what to film on your phone and design the rest.' },
          { title: 'Publish & engage', desc: 'Scheduled posting, comment replies and DM routing.' },
          { title: 'Review', desc: 'Monthly report and changes for next month.' },
        ],
      },
      {
        type: 'prose',
        tag: 'Pricing',
        h2: 'What affects the cost of social media management?',
        bullets: [
          'Number of platforms',
          'Posts and reels per month',
          'Whether we shoot content or edit what you send',
          'Community management hours and response expectations',
          'Ad management added on top',
        ],
      },
      {
        type: 'links',
        h2: 'Social media for your industry',
        links: [
          { to: '/industries/restaurants-cafes', label: 'Restaurants & cafes' },
          { to: '/industries/real-estate', label: 'Real estate' },
          { to: '/industries/architects', label: 'Architects & interior designers' },
          { to: '/industries/clinics', label: 'Clinics & doctors' },
          { to: '/blog/instagram-ideas-restaurants-cafes', label: 'Instagram ideas for cafes & restaurants' },
        ],
      },
      {
        type: 'faq',
        faqs: [
          ['How many posts per month do I need?', 'Consistency matters more than volume. Many local businesses do well with a few quality posts and reels every week; we recommend a number based on your goals and how much content you can provide.'],
          ['Do you shoot photos and videos?', 'We mostly edit footage you record on your phone, and guide you on what to shoot. On-site shoots can be arranged separately.'],
          ['Will you reply to comments and DMs?', 'We reply to general comments and questions and pass enquiries, pricing and bookings to your team so no lead is missed.'],
          ['Should I start with organic posts or ads?', 'Have a credible page first (bio, highlights, recent posts), then run ads. Ads send people to your profile, and an empty profile wastes that traffic.'],
          ['Who owns the accounts?', 'You. We work with access you give us and never change ownership or login details.'],
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  'meta-ads': {
    banner: 'Facebook and Instagram ad campaigns that bring real enquiries — lead forms with qualifying questions, click-to-WhatsApp ads, retargeting and proper tracking.',
    intro: {
      h2: 'Meta ads that focus on lead quality, not cheap clicks',
      paras: [
        'Meta (Facebook and Instagram) lets you reach people in a specific area, age group or interest even before they start searching. That makes it powerful for real estate projects, clinics, cafes, coaching, fashion and local services. It also makes it easy to waste money: a form that is too easy to fill brings lots of "leads" who never pick up the phone.',
        'We set campaigns up to attract fewer but better enquiries — with qualifying questions, the right campaign objective, a fast landing page or WhatsApp flow, and tracking that tells Meta which leads were actually useful. For the chat route, read [how click-to-WhatsApp ads work](/blog/click-to-whatsapp-ads-india). When chats outgrow one phone, add a team inbox (per-user add-on) and chatbot with the [WhatsApp Business API](/services/whatsapp-business-api).',
      ],
    },
    blocks: [
      {
        type: 'cards',
        tag: 'Campaign types',
        h2: 'Meta campaigns we run',
        items: [
          { title: 'Instant lead forms', desc: 'Forms inside Facebook/Instagram with custom questions (budget, location, timeline) to filter casual clicks.' },
          { title: 'Click-to-WhatsApp ads', desc: 'People start a WhatsApp chat with you directly — great for cafes, salons, retail and local services.' },
          { title: 'Website conversion campaigns', desc: 'Traffic to a landing page optimised for calls, form fills or purchases.' },
          { title: 'Retargeting', desc: 'Reminding website visitors, video viewers and profile engagers to come back.' },
          { title: 'Awareness for launches', desc: 'Reach and video campaigns for new outlets, projects or products in a defined area.' },
          { title: 'Catalogue & sales ads', desc: 'Product ads for e-commerce stores connected to your catalogue.' },
        ],
      },
      {
        type: 'videos',
        ids: [23],
        tag: 'Short video',
        h2: 'Google Ads vs Meta Ads: search vs scroll',
        intro: 'Google Ads catch people who are searching; Meta Ads reach people while they scroll. A short AI presenter reel we made for our own brand. Tap to watch it with sound, or read the full [Meta Ads vs Google Ads comparison](/blog/meta-ads-vs-google-ads).',
      },
      {
        type: 'prose',
        tag: 'One team',
        h2: 'Facebook ads agency and Instagram ads agency in one',
        paras: ['Facebook and Instagram ads are bought from the same Meta account, so you do not need two agencies. What changes is where each one does the heavy lifting:'],
        bullets: [
          '**Facebook ads** often suit property, finance, education and home services, where people read before they enquire',
          '**Instagram ads** often suit fashion, food, beauty and D2C brands, where the picture or Reel makes the first impression',
          '**Small businesses** can start with one campaign, one area and one WhatsApp number, then add more once the enquiries are good',
        ],
        after: ['We test both placements and move the budget to the one that brings better enquiries. Only want your page posts handled? See [Facebook page management](/services/facebook-page-management) and [Instagram management](/services/instagram-management).'],
      },
      {
        type: 'prose',
        tag: 'Lead quality',
        h2: 'How we improve the quality of Meta leads',
        bullets: [
          'Higher-intent form settings and 2–3 qualifying questions',
          'Clear offer and pricing hints in the ad so expectations match',
          'Instant follow-up: leads flow to a Google Sheet, CRM or WhatsApp within minutes',
          'Meta Pixel and Conversions API set up so the algorithm learns from real outcomes',
          'Regular creative testing — images, carousels and reels made for the feed',
          'Excluding past customers and junk audiences where possible',
        ],
      },
      {
        type: 'prose',
        tag: 'Special categories',
        h2: 'Real estate, finance and health ads follow stricter rules',
        paras: [
          'Meta restricts targeting for housing, credit and employment ads, and has policies for health-related claims. We plan campaigns within these rules — for example using broader location targeting for [real estate](/industries/real-estate) and avoiding guaranteed-approval language for [loan agents](/industries/finance-loan-agents) — so your account stays healthy.',
        ],
      },
      {
        type: 'process',
        h2: 'How we run your Meta ads',
        steps: [
          { title: 'Account & tracking check', desc: 'Business Manager, page, pixel, domain verification and Conversions API.' },
          { title: 'Offer & audience plan', desc: 'What we promote, to whom, where, and the qualifying questions.' },
          { title: 'Creatives', desc: 'Static, carousel and reel ads in your brand style.' },
          { title: 'Launch & learn', desc: 'Controlled budget during the learning phase, daily checks.' },
          { title: 'Optimise & report', desc: 'Pause what does not work, scale what does, weekly lead-quality review.' },
        ],
      },
      {
        type: 'prose',
        tag: 'Budget',
        h2: 'What affects Meta ads cost?',
        bullets: [
          'Your city and how many advertisers target the same audience',
          'Your offer and how clearly it is communicated',
          'Lead form vs. WhatsApp vs. website objective',
          'Number of campaigns and creatives we manage each month',
        ],
        after: ['Not sure whether Meta or Google suits you better? Read [Meta Ads vs Google Ads](/blog/meta-ads-vs-google-ads) or look at our [Google Ads service](/services/google-ads).'],
      },
      {
        type: 'prose',
        tag: 'Official guidance',
        h2: 'Staying within Meta’s rules',
        paras: [
          'Every campaign we run follows Meta’s [Advertising Standards](https://transparency.meta.com/policies/ad-standards/) — especially for health, finance, real estate and other sensitive categories, where misleading claims or the wrong targeting can get ads rejected or an account restricted.',
        ],
      },
      {
        type: 'links',
        h2: 'Meta ads in your city',
        links: [
          { to: '/locations/delhi/meta-ads', label: 'Meta ads agency in Delhi' },
          { to: '/locations/noida/meta-ads', label: 'Meta ads agency in Noida' },
          { to: '/locations/greater-noida/meta-ads', label: 'Meta ads agency in Greater Noida' },
          { to: '/locations/ghaziabad/meta-ads', label: 'Meta ads agency in Ghaziabad' },
          { to: '/locations/indirapuram/meta-ads', label: 'Meta ads agency in Indirapuram' },
          { to: '/locations/gurugram/meta-ads', label: 'Meta ads agency in Gurugram' },
          { to: '/locations/faridabad/meta-ads', label: 'Meta ads agency in Faridabad' },
          { to: '/locations/lucknow/meta-ads', label: 'Meta ads agency in Lucknow' },
          { to: '/locations/meerut/meta-ads', label: 'Meta ads agency in Meerut' },
          { to: '/locations/agra/meta-ads', label: 'Meta ads agency in Agra' },
          { to: '/locations/kanpur/meta-ads', label: 'Meta ads agency in Kanpur' },
          { to: '/locations/varanasi/meta-ads', label: 'Meta ads agency in Varanasi' },
          { to: '/locations/chandigarh/meta-ads', label: 'Meta ads agency in Chandigarh' },
          { to: '/locations/mohali/meta-ads', label: 'Meta ads agency in Mohali' },
          { to: '/locations/panchkula/meta-ads', label: 'Meta ads agency in Panchkula' },
          { to: '/locations/ludhiana/meta-ads', label: 'Meta ads agency in Ludhiana' },
          { to: '/locations/jaipur/meta-ads', label: 'Meta ads agency in Jaipur' },
          { to: '/locations/dehradun/meta-ads', label: 'Meta ads agency in Dehradun' },
          { to: '/locations/hyderabad/meta-ads', label: 'Meta ads agency in Hyderabad' },
          { to: '/locations/bengaluru/meta-ads', label: 'Meta ads agency in Bengaluru' },
          { to: '/locations/pune/meta-ads', label: 'Meta ads agency in Pune' },
          { to: '/locations/mumbai/meta-ads', label: 'Meta ads agency in Mumbai' },
          { to: '/locations/ahmedabad/meta-ads', label: 'Meta ads agency in Ahmedabad' },
          { to: '/locations/chennai/meta-ads', label: 'Meta ads agency in Chennai' },
          { to: '/locations/kolkata/meta-ads', label: 'Meta ads agency in Kolkata' },
          { to: '/locations/indore/meta-ads', label: 'Meta ads agency in Indore' },
          { to: '/locations/surat/meta-ads', label: 'Meta ads agency in Surat' },
          { to: '/locations/kochi/meta-ads', label: 'Meta ads agency in Kochi' },
          { to: '/locations/coimbatore/meta-ads', label: 'Meta ads agency in Coimbatore' },
        ],
      },
      {
        type: 'faq',
        faqs: [
          ['Is Orizova also a Facebook ads agency?', 'Yes. Meta ads is the current name for Facebook and Instagram ads. We plan and run both from one ad account, which stays in your name.'],
          ['I am searching for a Meta ads agency near me. Do you work in my city?', 'We are in Delhi NCR and work with businesses across India over calls and WhatsApp. Ads can be shown only in the areas you serve. See our pages for [Chandigarh](/locations/chandigarh/meta-ads), [Jaipur](/locations/jaipur/meta-ads), [Hyderabad](/locations/hyderabad/meta-ads) and [Noida](/locations/noida/meta-ads).'],
          ['How much does a Meta ads agency charge in India?', 'Agencies charge a management fee, and the ad budget is paid to Meta separately. The fee depends on the number of campaigns, creatives and landing pages. We give a fixed, written quote. For market ranges, read [what Meta ads cost in India](/blog/meta-ads-cost-india).'],
          ['What is the minimum budget for Meta ads?', 'You can start small, but the campaign needs enough budget to exit the learning phase. We recommend a starting daily budget after looking at your area and goal.'],
          ['Why are my current Meta leads junk?', 'Usually because the form is set for maximum volume, the offer is vague, or nobody follows up quickly. Fixing the form type, adding qualifying questions and speeding up follow-up generally helps.'],
          ['Do you design the ad creatives?', 'Yes. We design static, carousel and reel ads, and can edit videos you shoot.'],
          ['Can you run ads to WhatsApp instead of a form?', 'Yes. Click-to-WhatsApp works well when your team can reply quickly and the conversation needs a personal touch.'],
          ['Who owns the ad account and data?', 'You do. Campaigns run in your ad account with your payment method, and you keep all data and audiences.'],
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  'google-ads': {
    banner: 'Search, local, Performance Max and YouTube campaigns that reach people already looking for your service — with tight keywords, negative keywords and call tracking.',
    intro: {
      h2: 'Be the first answer when customers search',
      paras: [
        'When someone types "skin clinic in Indirapuram", "architect in Mohali" or "home loan agent near me", they are ready to act. Google Ads puts you at the top of those results within days. The catch is that a poorly set up account also shows your ads for irrelevant searches, burning budget on clicks that will never become customers.',
        'We build Google Ads accounts around intent: tightly grouped keywords, a growing negative keyword list, ad copy that matches the search, and landing pages that load fast and ask for one clear action. Every call and form is tracked so you can see which keywords bring business. No suitable page yet? We can [build the website or landing page](/services/website-development) first.',
      ],
    },
    blocks: [
      {
        type: 'cards',
        tag: 'Campaign types',
        h2: 'Google campaigns we manage',
        items: [
          { title: 'Search campaigns', desc: 'Text ads on Google search for high-intent keywords — the core of most local accounts.' },
          { title: 'Local & call campaigns', desc: 'Ads that drive calls and directions, linked to your Google Business Profile.' },
          { title: 'Performance Max', desc: 'Google’s automated campaign across Search, YouTube, Display and Maps — useful once tracking is solid.' },
          { title: 'YouTube ads', desc: 'Short video ads for awareness and remarketing in your service area.' },
          { title: 'Shopping', desc: 'Product listings for e-commerce stores connected to Merchant Center.' },
          { title: 'Account audits', desc: 'A clear review of an existing account with a prioritised fix list.' },
        ],
      },
      {
        type: 'videos',
        ids: [23],
        tag: 'Short video',
        h2: 'Google Ads vs Meta Ads: search vs scroll',
        intro: 'Google Ads catch people who are searching; Meta Ads reach people while they scroll. A short AI presenter reel we made for our own brand. Tap to watch it with sound, or read the full [Meta Ads vs Google Ads comparison](/blog/meta-ads-vs-google-ads).',
      },
      {
        type: 'prose',
        tag: 'Setup',
        h2: 'What a well-built Google Ads account includes',
        bullets: [
          'Keyword research by service and location, with match types chosen deliberately',
          'Negative keywords to block jobs, free, DIY and irrelevant searches',
          'Ad copy and assets (sitelinks, callouts, call and location assets)',
          'Conversion tracking for calls, WhatsApp clicks and form submissions',
          'Landing pages built for the ad — see [website development](/services/website-development)',
          'Location and schedule settings that match when you can take calls',
        ],
      },
      {
        type: 'process',
        h2: 'How we manage Google Ads',
        steps: [
          { title: 'Research', desc: 'Keywords, competitors, search volumes and realistic cost per click in your area.' },
          { title: 'Build', desc: 'Campaign structure, ads, assets and tracking.' },
          { title: 'Launch', desc: 'Controlled budget and daily search-term checks in the first weeks.' },
          { title: 'Optimise', desc: 'Bids, negatives, ad tests and landing page improvements.' },
          { title: 'Report', desc: 'Monthly results in plain language: spend, calls, leads, cost per lead.' },
        ],
      },
      {
        type: 'prose',
        tag: 'Budget',
        h2: 'What affects Google Ads cost?',
        bullets: [
          'Cost per click for your keywords — legal, finance and real estate terms are usually more expensive',
          'How many services and locations you want to cover',
          'Landing page quality, which affects Quality Score and cost',
          'Management scope: number of campaigns, ad tests and reports',
        ],
        after: ['For businesses depending on nearby customers, combine ads with [local SEO](/services/local-seo) so you also appear in the free map results.'],
      },
      {
        type: 'prose',
        tag: 'Official guidance',
        h2: 'Staying within Google’s rules',
        paras: [
          'Some industries have extra Google Ads requirements. Clinics and healthcare businesses, for example, must follow Google’s [healthcare and medicines policy](https://support.google.com/adspolicy/answer/176031). We check the rules for your category before a campaign goes live, so ads are approved quickly and accounts stay in good standing.',
        ],
      },
      {
        type: 'faq',
        faqs: [
          ['Google Ads or Meta Ads — which is better?', 'Google catches people who are already searching; Meta reaches people before they search. Many businesses use both. Our [comparison guide](/blog/meta-ads-vs-google-ads) explains when each makes sense.'],
          ['How soon will Google Ads bring enquiries?', 'Ads can show the same day they are approved. The first few weeks are for learning which keywords convert, after which cost per lead usually becomes more stable.'],
          ['Can you fix my existing account?', 'Yes. We start with an audit of search terms, tracking and structure, then fix the biggest leaks first.'],
          ['Do I need a new website to run Google Ads?', 'Not always, but a fast, focused landing page normally lowers cost per lead. We can build one for each main service.'],
          ['Can clinics use Google Ads?', 'Clinics can run factual search ads — a service the clinic offers, timings, a new branch — within Google’s healthcare policy and the NMC advertising guidelines. No claims, offers or promotion of individual doctors, and we charge a fixed fee, never per lead or per patient. See [NMC-compliant clinic marketing](/industries/clinics).'],
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  seo: {
    banner: 'On-page, technical and content SEO that helps businesses across India rank on Google for the searches that bring real enquiries.',
    intro: {
      h2: 'SEO that targets searches with buying intent',
      paras: [
        'Ranking for a keyword nobody searches, or one that only brings students looking for free information, does not help your business. Good SEO starts by finding the searches your customers actually use — the services, the locations, the questions they ask before buying — and then makes sure your website has the best page for each of them.',
        'Orizova Digital combines technical fixes, page-by-page optimisation, useful content and local signals. You get a clear plan, monthly work you can see, and reporting based on rankings, traffic and enquiries from search.',
      ],
    },
    blocks: [
      {
        type: 'cards',
        tag: 'What is included',
        h2: 'What our SEO agency does for you',
        items: [
          { title: 'Technical SEO', desc: 'Crawlability, speed, mobile usability, indexing, sitemaps, redirects and structured data.' },
          { title: 'On-page SEO', desc: 'Titles, descriptions, headings, internal links and content improvements page by page.' },
          { title: 'Keyword research & mapping', desc: 'One clear target keyword per page so your pages do not compete with each other.' },
          { title: 'Content SEO', desc: 'Service pages, location pages and blog posts that answer real customer questions.' },
          { title: 'Local SEO', desc: 'Google Business Profile, reviews and citations.', to: '/services/local-seo' },
          { title: 'Off-page SEO', desc: 'Genuine mentions, listings and links from relevant websites — no spam networks.' },
        ],
      },
      {
        type: 'videos',
        ids: [22],
        tag: 'Short video',
        h2: 'Why a new website needs SEO',
        intro: 'A short AI presenter reel we made for our own brand: why a brand-new website will not get Google traffic on its own, and what technical SEO and keyword research fix. Tap to watch it with sound. We also make videos like this for clients, see [AI UGC ads](/services/ai-ugc-ads).',
      },
      {
        type: 'process',
        h2: 'Our SEO process',
        steps: [
          { title: 'Audit', desc: 'Technical crawl, current rankings, competitors and content gaps.' },
          { title: 'Keyword map', desc: 'The keyword each page should own, and the new pages you need.' },
          { title: 'Fix & optimise', desc: 'Technical issues first, then on-page improvements.' },
          { title: 'Create', desc: 'New service, location and blog content on a monthly schedule.' },
          { title: 'Build authority', desc: 'Listings, PR mentions and links that make sense for your business.' },
          { title: 'Measure', desc: 'Search Console, rankings and enquiries — reviewed every month.' },
        ],
      },
      {
        type: 'prose',
        tag: 'Our own proof',
        h2: 'What our SEO did for our own website',
        paras: [
          '**Our own site went from almost no Google visibility in September 2026 to more than 200 impressions a day by mid-November.** Over those three months Search Console recorded 4,030 impressions and 90 clicks, at an average position of 30.5. The screenshot is on our [case studies page](/case-studies).',
          'Those are early-stage numbers, and we show them as they are. Impressions come first, then better positions, then clicks. The work behind them was the same as we do for clients: fast pre-rendered pages, one clear topic per page, structured data and guides that answer real questions. If your current site cannot support that, we can [redesign the website](/services/website-development) and keep the pages that already rank.',
        ],
      },
      {
        type: 'prose',
        tag: 'Honest SEO',
        h2: 'What we will not do',
        bullets: [
          'Promise number-one rankings or guaranteed timelines',
          'Buy bulk backlinks, use private blog networks or spin content',
          'Create fake reviews or keyword-stuffed pages with only the city name changed',
        ],
        after: ['These shortcuts can work briefly and then cause penalties. Sustainable SEO compounds instead.'],
      },
      {
        type: 'prose',
        tag: 'Pricing',
        h2: 'What affects the cost of SEO?',
        bullets: [
          'Size and technical condition of your website',
          'Competition for your keywords and locations',
          'How much new content is needed each month',
          'Number of locations or Google Business Profiles',
        ],
      },
      {
        type: 'links',
        h2: 'SEO by city',
        links: [
          { to: '/locations/ghaziabad/seo', label: 'SEO company in Ghaziabad' },
          { to: '/locations/noida/seo', label: 'SEO company in Noida' },
          { to: '/locations/delhi/seo', label: 'SEO company in Delhi' },
          { to: '/locations/chandigarh/seo', label: 'SEO company in Chandigarh' },
          { to: '/locations/lucknow/seo', label: 'SEO company in Lucknow' },
          { to: '/locations/hyderabad/seo', label: 'SEO company in Hyderabad' },
        ],
      },
      {
        type: 'prose',
        tag: 'Official guidance',
        h2: 'The rules we work by',
        paras: [
          'Our SEO follows Google’s own [Search Central documentation](https://developers.google.com/search/docs) — useful content, clean technical setup and genuine links — and avoids the tactics Google treats as spam, such as thin copy-paste location pages, keyword stuffing or paid link schemes. That keeps your rankings stable through algorithm updates.',
        ],
      },
      {
        type: 'faq',
        faqs: [
          ['How long does SEO take?', 'It depends on your website’s age, condition and competition. Technical fixes and local improvements can show movement within a few months; competitive keywords take longer. We share a realistic timeline after the audit.'],
          ['Do you guarantee first-page rankings?', 'No. Google does not allow anyone to guarantee rankings. We guarantee transparent work and reporting, and we focus on searches that bring enquiries.'],
          ['Is SEO better than Google Ads?', 'They do different jobs. Ads bring immediate traffic while you pay; SEO builds free traffic over time. Many businesses run ads while SEO grows.'],
          ['Can you do SEO for a website built by someone else?', 'Yes. If the platform blocks important fixes, we will tell you and suggest options.'],
          ['What reports will I get?', 'A monthly report with work done, keyword positions, Search Console clicks and enquiries from organic search.'],
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  'ai-search-optimization': {
    banner: 'More people now ask Google’s AI Overviews, ChatGPT and Gemini “which clinic / agency / builder should I choose?”. We make sure your business is one the answer can find, trust and name.',
    intro: {
      h2: 'Be a business AI answers can find and trust',
      paras: [
        'Search is changing. Instead of ten blue links, many people now read an AI-written answer first — in Google’s AI Overviews and AI Mode, in ChatGPT search, in Gemini or in Perplexity. Those answers name a few businesses and link to a few pages. If your website is unclear, your details are inconsistent or nobody else on the web mentions you, you are simply left out.',
        'AI search optimization — also called AEO (answer engine optimization) or GEO (generative engine optimization) — is the work of making your business easy for these tools to understand, trust and cite. At Orizova Digital we treat it as an extension of good [SEO](/services/seo) and [local SEO](/services/local-seo), not a replacement: the same strong, crawlable, genuinely useful pages are what AI systems read.',
      ],
    },
    blocks: [
      {
        type: 'cards',
        tag: 'What is included',
        h2: 'Our AI search optimization services',
        items: [
          { title: 'AI visibility check', desc: 'We ask ChatGPT, Gemini, Perplexity and Google the questions your customers ask, and record whether you appear, who appears instead and which pages are cited.' },
          { title: 'Answer-first content', desc: 'Clear, direct answers at the top of your key pages — what you do, where, for whom, how long and what it costs — written for people first.' },
          { title: 'FAQ & comparison pages', desc: 'Pages that answer the real questions buyers ask before choosing, in plain language that is easy to quote accurately.' },
          { title: 'Entity & brand consistency', desc: 'The same name, address, phone, services and description on your website, Google Business Profile, social profiles and directories.' },
          { title: 'Schema & technical setup', desc: 'Organization, LocalBusiness, Service and FAQ structured data that matches the visible page, plus crawl access for search and AI crawlers you choose to allow.' },
          { title: 'Mentions, reviews & citations', desc: 'Genuine reviews, listings and mentions on trusted, relevant sites — the outside signals AI answers lean on.', to: '/services/local-seo' },
        ],
      },
      {
        type: 'prose',
        tag: 'How it works',
        h2: 'How AI answers decide which businesses to mention',
        paras: [
          'There is no secret switch. Google states that there are no extra requirements to appear in AI Overviews or AI Mode beyond being indexed and eligible to show a snippet, and it recommends the same fundamentals as normal search: crawlable pages, internal links, important content in text, a good page experience and structured data that matches the page (see Google’s guide to [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)).',
          'ChatGPT search uses OpenAI’s own crawler, OAI-SearchBot, and OpenAI advises site owners to allow it in robots.txt if they want to appear in ChatGPT’s search answers (see OpenAI’s [crawler documentation](https://developers.openai.com/api/docs/bots)). Beyond access, these tools favour sources that answer the question clearly and are backed up by other trusted sites.',
        ],
        bullets: [
          'Your pages must be crawlable and indexed — blocked or JavaScript-only content is invisible',
          'The answer must be on the page in plain text, close to the top',
          'Your business details must match everywhere, so the tool is sure it is the same business',
          'Other sites — reviews, directories, news, industry lists — should mention you',
        ],
      },
      {
        type: 'process',
        h2: 'Our AI search optimization process',
        steps: [
          { title: 'Prompt research', desc: 'List the questions your buyers ask AI tools — by service, city and problem.' },
          { title: 'Visibility check', desc: 'Test those questions across ChatGPT, Gemini, Perplexity and Google, and note who gets cited.' },
          { title: 'Fix the basics', desc: 'Crawl access, indexing, speed, schema and consistent business details.' },
          { title: 'Answer-first content', desc: 'Rewrite key pages and add FAQ and comparison pages that answer clearly.' },
          { title: 'Build trust signals', desc: 'Reviews, listings and genuine mentions on relevant sites.' },
          { title: 'Re-check monthly', desc: 'Repeat the same questions and report what changed.' },
        ],
      },
      {
        type: 'prose',
        tag: 'Honest AEO',
        h2: 'What we will not promise',
        bullets: [
          'Guaranteed mentions in ChatGPT, Gemini or Google AI Overviews — no one controls these answers',
          'Magic files or tags that “unlock” AI search — Google says none are needed',
          'Fake reviews, paid fake listicles or AI-spun pages that only change the city name',
        ],
        after: ['AI answers change from one question to the next and from one week to the next. What reliably helps is being the clearest, most consistent and best-referenced business for your topic — and that also strengthens your normal Google rankings.'],
      },
      {
        type: 'prose',
        tag: 'Who it helps most',
        h2: 'Businesses where AI search matters now',
        paras: ['AI answers are most common for research-heavy questions — “best dental implant clinic in Noida”, “how much does a website cost”, “which immigration consultant is genuine”. It matters most for [clinics](/industries/clinics), [dental clinics](/industries/dental-clinics), [professional firms](/industries/professional-services), [immigration consultants](/industries/immigration-consultants), [education](/industries/education), [startups & SaaS](/industries/startups-saas) and [manufacturers](/industries/manufacturers-exporters) whose buyers compare carefully before they call.'],
      },
      {
        type: 'prose',
        tag: 'Pricing',
        h2: 'What affects the cost of AI search optimization?',
        bullets: [
          'How many services, cities and buyer questions you want to cover',
          'The current condition of your website and SEO',
          'How much new answer-first content is needed',
          'Whether reviews, listings and profiles need cleaning up first',
        ],
        after: ['It is usually most cost-effective as part of an [SEO](/services/seo) plan, because the same pages and fixes serve both.'],
      },
      {
        type: 'faq',
        faqs: [
          ['What is the difference between SEO, AEO and GEO?', 'SEO helps your pages rank in normal search results. AEO (answer engine optimization) shapes your content so it can be used as a direct answer. GEO (generative engine optimization) focuses on being mentioned and cited in AI-generated answers such as ChatGPT or Google AI Overviews. In practice they overlap heavily, and good SEO is the foundation for all three.'],
          ['Can you guarantee my business will appear in ChatGPT?', 'No. Nobody controls what AI tools say. We improve the signals they rely on — clear pages, consistent details, reviews and mentions — and we check the same questions every month so you can see what changes.'],
          ['Do I need an llms.txt file to appear in AI search?', 'Google says no special files or markup are needed for AI Overviews or AI Mode. An llms.txt file is harmless and some tools read it, but it is not a ranking switch. Crawlable, clear, well-linked pages matter far more.'],
          ['How long does it take to show up in AI answers?', 'Technical and content fixes can be picked up as soon as pages are re-crawled, but being trusted enough to be recommended usually builds over months, like SEO. We share a realistic view after the visibility check.'],
          ['Will this also help my Google rankings?', 'Yes. Answer-first content, structured data, consistent business details and genuine mentions are also good SEO, so the work supports both normal rankings and AI answers.'],
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  'local-seo': {
    banner: 'Google Business Profile optimisation, reviews, citations and location pages — so nearby customers find you on Google Maps — wherever your business is in India.',
    intro: {
      h2: 'Get found when people search “near me”',
      paras: [
        'For clinics, restaurants, cafes, salons, showrooms and service businesses, the three map results at the top of Google — the local pack — often get the call before anyone scrolls to the websites below. Local SEO is the work that helps your business appear there.',
        'Google ranks local results mainly on relevance (does your profile match the search?), distance (how close are you?) and prominence (reviews, mentions and website strength). We cannot change your distance, but we can make your profile, reviews and website far more relevant and trustworthy.',
      ],
    },
    blocks: [
      {
        type: 'prose',
        tag: 'What is included',
        h2: 'Our local SEO work',
        bullets: [
          '**Google Business Profile:** correct categories, services, products, description, hours, photos, booking link and regular posts',
          '**Reviews system:** a simple way to ask happy customers for reviews and templates to reply to every review',
          '**NAP consistency:** your name, address and phone the same across Justdial, Sulekha, IndiaMART, Bing Places, Apple Maps and other directories',
          '**Local pages:** service and location pages on your website that match how people search',
          '**Local schema:** structured data that tells Google your business type, area served and contact details',
          '**Tracking:** calls, direction requests and website clicks from your profile',
        ],
      },
      {
        type: 'prose',
        tag: 'Ethics',
        h2: 'Real reviews only',
        paras: [
          'Buying reviews or asking staff to post them can get your profile suspended and breaks consumer protection rules. We help you collect genuine reviews steadily — at the right moment, with a direct link — and reply professionally to every review, including negative ones.',
        ],
      },
      {
        type: 'process',
        h2: 'Local SEO in five steps',
        steps: [
          { title: 'Profile audit', desc: 'Categories, verification status, duplicates and competitor comparison.' },
          { title: 'Optimise', desc: 'Complete every profile field, add services, photos and booking links.' },
          { title: 'Citations', desc: 'Fix and build consistent listings on major Indian directories.' },
          { title: 'Reviews & posts', desc: 'Set up a review routine and a monthly posting plan.' },
          { title: 'Local content', desc: 'Location and service pages on your website, linked from the profile.' },
        ],
      },
      {
        type: 'links',
        h2: 'Local SEO in your city',
        links: [
          { to: '/locations/ghaziabad/seo', label: 'Ghaziabad' },
          { to: '/locations/noida/seo', label: 'Noida' },
          { to: '/locations/delhi/seo', label: 'Delhi' },
          { to: '/locations/chandigarh/seo', label: 'Chandigarh' },
          { to: '/blog/google-business-profile-guide', label: 'Google Business Profile guide' },
          { to: '/blog/local-seo-checklist', label: 'Local SEO checklist' },
        ],
      },
      {
        type: 'prose',
        tag: 'Official guidance',
        h2: 'How Google ranks local results',
        paras: [
          'Google says local results are based mainly on relevance, distance and prominence — see [how to improve your local ranking on Google](https://support.google.com/business/answer/7091). We work on all three, and we follow Google’s [guidelines for representing your business](https://support.google.com/business/answer/3038177) exactly: your real business name, a genuine address or service area, and no keyword-stuffed names that risk suspension.',
        ],
      },
      {
        type: 'faq',
        faqs: [
          ['How long does local SEO take?', 'Profile fixes can show results within weeks; building reviews and citations is ongoing. Competitive areas take longer.'],
          ['Can you rank me in an area where I don’t have an office?', 'Map rankings depend heavily on distance from the searcher, so ranking far from your address is difficult. Location pages on your website and Google Ads can cover nearby areas instead.'],
          ['I don’t have a shop or office. Can I still have a Google Business Profile?', 'Yes, as a service-area business that hides its address and lists the areas it serves — if you meet customers at their location.'],
          ['My profile is suspended. Can you help?', 'We can review the likely reason, fix the profile details and guide you through Google’s reinstatement request.'],
          ['Do you buy reviews?', 'Never. Fake reviews risk suspension and legal trouble. We help you collect real ones consistently.'],
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  'video-editing': {
    banner: 'Reels, short-form ads, brand films and kinetic-typography videos edited for Instagram, YouTube and Meta ads — from footage you shoot on your phone or camera.',
    intro: {
      h2: 'Edits that hold attention past the first three seconds',
      paras: [
        'On Instagram and YouTube Shorts, viewers decide within moments whether to keep watching. The edit decides that: a strong opening frame, tight cuts, readable captions, music that fits, and a clear message before they scroll away. Good editing can make simple phone footage look professional.',
        'We edit reels for brands, ad creatives for campaigns, longer brand films and animated typography. You can see samples in our [creative work gallery](/creative-work).',
      ],
    },
    blocks: [
      {
        type: 'cards',
        tag: 'What we edit',
        h2: 'Video editing services',
        items: [
          { title: 'Instagram reels & YouTube Shorts', desc: 'Vertical 9:16 edits with hooks, captions and trending-style pacing.' },
          { title: 'Ad creatives', desc: 'Short videos made for Meta and YouTube ads, with multiple hook versions for testing.' },
          { title: 'Brand films', desc: 'Longer stories about your business, team or process for your website and YouTube.' },
          { title: 'Kinetic typography', desc: 'Animated text videos for announcements, quotes and explainers.' },
          { title: 'Product & food videos', desc: 'Close-up, fast-paced edits for restaurants, cafes, fashion and retail.' },
          { title: 'Subtitles & resizing', desc: 'Captions in English or Hindi and versions for 9:16, 1:1 and 16:9.' },
        ],
      },
      {
        type: 'prose',
        tag: 'Working together',
        h2: 'How sending footage and revisions work',
        bullets: [
          'You upload raw clips to Google Drive or a similar link; phone footage is fine',
          'We share a short brief template: goal, key message, call to action, references',
          'First cut is shared for feedback, followed by agreed revision rounds',
          'Final files are delivered in the formats you need for each platform',
        ],
        after: ['We use music and assets that are licensed for your use, or platform-library audio when you post natively. Need a logo or title style first? See [branding and design](/services/branding-designing).'],
      },
      {
        type: 'process',
        h2: 'Our editing process',
        steps: [
          { title: 'Brief', desc: 'Purpose, platform, length, style references.' },
          { title: 'Selects', desc: 'We choose the strongest shots and structure the story.' },
          { title: 'Edit', desc: 'Cuts, captions, motion graphics, colour and sound.' },
          { title: 'Review', desc: 'You comment on the draft; we refine.' },
          { title: 'Deliver', desc: 'Final exports for each platform and aspect ratio.' },
        ],
      },
      {
        type: 'prose',
        tag: 'Pricing',
        h2: 'What affects the cost of video editing?',
        bullets: [
          'Video length and number of videos per month',
          'Motion graphics, typography animation or simple cuts',
          'Footage quality and how much sorting is needed',
          'Number of revisions and versions (formats, languages, hooks)',
        ],
      },
      {
        type: 'links',
        h2: 'Related services',
        links: [
          { to: '/creative-work', label: 'See our video work' },
          { to: '/services/ai-video-production', label: 'AI video production (no shoot needed)' },
          { to: '/services/social-media-marketing', label: 'Social media marketing' },
          { to: '/services/meta-ads', label: 'Meta ads' },
          { to: '/industries/restaurants-cafes', label: 'Restaurants & cafes' },
        ],
      },
      {
        type: 'prose',
        tag: 'What makes a good reel',
        h2: 'What we focus on in every edit',
        bullets: [
          'A hook in the first second — movement, a question or the end result shown first',
          'Captions that are readable on a small screen and stay inside safe zones',
          'Pacing that matches the platform: quicker for reels, more breathing room for brand films',
          'A clear ending: what you want the viewer to do next',
        ],
      },
      {
        type: 'faq',
        faqs: [
          ['Do you also shoot the videos?', 'Our core service is editing. We guide you on what to shoot on your phone, and on-site shoots can be discussed separately.'],
          ['Is phone footage good enough?', 'Yes, for most reels. Good light, steady shots and clear audio matter more than the camera.'],
          ['Can you provide monthly reel packages?', 'Yes. Regular editing for a fixed number of reels per month is common for brands that post consistently.'],
          ['How many revisions are included?', 'Revision rounds are agreed upfront in the quote so timelines stay predictable.'],
          ['Do you add subtitles?', 'Yes, in English or Hindi. Most people watch reels without sound, so captions are recommended.'],
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  'branding-designing': {
    banner: 'Logos, brand identity systems, social media templates, packaging and pitch decks for businesses across India.',
    intro: {
      h2: 'A brand people recognise and remember',
      paras: [
        'Branding is how your business looks, sounds and feels everywhere a customer meets it — signboard, Instagram, website, visiting card, packaging and WhatsApp messages. When those touchpoints are consistent, people recognise you faster and trust you sooner.',
        'We design logos and complete identity systems, then turn them into practical templates your team can use every day, so the brand stays consistent long after the project ends.',
      ],
    },
    blocks: [
      {
        type: 'cards',
        tag: 'What we design',
        h2: 'Branding and design services',
        items: [
          { title: 'Logo design', desc: 'Concepts based on your positioning, refined into primary and secondary logo versions.' },
          { title: 'Brand identity & guidelines', desc: 'Colours, typography, imagery style and usage rules in one reference document.' },
          { title: 'Social media kit', desc: 'Post, carousel, story and highlight templates — including LinkedIn carousels.' },
          { title: 'Packaging design', desc: 'Labels, boxes and inserts for D2C and retail products.' },
          { title: 'Pitch decks', desc: 'Investor and sales decks with clear storytelling and data layout.' },
          { title: 'Print collateral', desc: 'Visiting cards, brochures, menus and signage artwork.' },
        ],
      },
      {
        type: 'process',
        h2: 'Our branding process',
        steps: [
          { title: 'Discovery', desc: 'Your audience, competitors, personality and goals.' },
          { title: 'Direction', desc: 'Mood boards and positioning options to agree a direction.' },
          { title: 'Design', desc: 'Logo concepts, then a full identity system on the chosen route.' },
          { title: 'Refine', desc: 'Feedback rounds and real-world mock-ups.' },
          { title: 'Hand over', desc: 'All source files, export formats and brand guidelines.' },
        ],
      },
      {
        type: 'prose',
        tag: 'Pricing',
        h2: 'What affects the cost of branding?',
        bullets: [
          'Logo only vs. complete identity system',
          'Number of concepts and revision rounds',
          'Number of templates and collateral items',
          'Packaging formats and print specifications',
        ],
        after: ['Once your identity is ready, we can carry it across your [website](/services/website-development) and [social media](/services/social-media-marketing).'],
      },
      {
        type: 'prose',
        tag: 'When to rebrand',
        h2: 'Signs your brand needs attention',
        bullets: [
          'Your logo looks different on your signboard, Instagram and visiting card',
          'Customers confuse you with a competitor or cannot remember your name',
          'You have moved upmarket but your visuals still look like when you started',
          'Your team creates designs from scratch every time because there are no templates',
        ],
        after: [
          'A brand project does not have to mean starting over. Sometimes a refined logo, a tighter colour palette and a set of templates is enough to make everything look consistent and more premium. We recommend the smallest change that solves the problem.',
          'Good branding also makes marketing cheaper over time: ads, reels and posts become instantly recognisable, so people remember you after fewer impressions.',
        ],
      },
      {
        type: 'prose',
        tag: 'Your files',
        h2: 'Which logo file to use where',
        paras: ['Most brand problems start when someone sends the wrong file to a printer. This is what each file in your handover folder is for:'],
        table: {
          caption: 'Logo file guide',
          head: ['File', 'Use it for', 'Avoid using it for'],
          rows: [
            ['SVG', 'Websites and apps, at any size', 'WhatsApp and most office software'],
            ['PDF or AI (vector)', 'Signboards, packaging, printers and embroidery', 'Social media uploads'],
            ['PNG with clear background', 'Presentations, letterheads, reels and videos', 'Large-format printing'],
            ['JPG on white', 'Quick sharing and email', 'Placing over a colour or photo'],
            ['One-colour version', 'Stamps, bills, engraving and single-colour print', 'Main website header'],
            ['Square icon', 'Instagram, WhatsApp and Google Business Profile photo', 'Shop signboard'],
          ],
        },
        after: ['If you only have a small JPG of your current logo, we can redraw it as a clean vector file before any new design work.'],
      },
      {
        type: 'faq',
        faqs: [
          ['How many logo concepts will I see?', 'The number of concepts and revision rounds is agreed in the quote so you know exactly what to expect.'],
          ['Will I get the source files?', 'Yes — editable source files plus PNG, SVG and PDF exports for print and digital use.'],
          ['Can you refresh my existing logo instead of replacing it?', 'Yes. A refresh keeps the recognition you have built while modernising the look.'],
          ['Do you design social media templates?', 'Yes, templates for posts, carousels, stories and highlights so your team can create consistent content.'],
          ['Can you help with brand names and taglines?', 'We can help shape taglines and messaging as part of the discovery phase.'],
        ],
      },
    ],
  },
  ...aiVideoPages,
  ...socialPages,
  ...clinicWebsitePage,
  ...realEstatePages,
};

export default servicePages;
