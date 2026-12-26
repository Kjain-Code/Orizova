// SEO phase 2 (Dec 2026): two real-estate service pages.
//   /services/real-estate-website-development  — primary: "real estate website development"
//   /services/ai-video-ads-real-estate         — primary: "AI video ads for real estate"
// Rules: no invented clients, numbers or results. The only real-estate result
// we quote is the Hyderabad villa-plots case study (data/work/caseStudies.js).
// AI video samples are real: creativeWork ids 12, 13, 15.

const realEstatePages = {
  /* ------------------------------------------------------------------ */
  'real-estate-website-development': {
    banner: 'Builder and developer websites, single-project landing pages and broker sites — with configurations, price bands, floor plans, RERA details and lead capture that reaches your sales team on WhatsApp within minutes.',
    intro: {
      h2: 'A property website is judged in the first scroll',
      paras: [
        'Most property buyers meet your project on their phone — from an Instagram ad, a Google search for “3 BHK in Sector 150” or a link a broker forwards on WhatsApp. In the first scroll they want four answers: where exactly is it, what configurations are available, roughly what does it cost, and can I trust this builder. A slow builder website with a PDF brochure and a form at the bottom answers none of them, and most of your ad budget leaks away there.',
        'Orizova Digital builds real estate websites that answer those questions fast: a project landing page for every launch, a builder website that ties your projects and track record together, and broker sites that let channel partners capture their own leads. Every page shows the RERA registration details, loads quickly on mobile data and sends each enquiry straight to your sales team’s WhatsApp and CRM, tagged with the campaign it came from. We pair them with [real estate digital marketing](/industries/real-estate) so the ads and the page are planned together.',
      ],
    },
    blocks: [
      {
        type: 'cards',
        tag: 'What we build',
        h2: 'Real estate websites we develop',
        items: [
          { title: 'Builder & developer websites', desc: 'A company website with your story, delivered and ongoing projects, a page per project, construction updates, NRI information and careers — built so each project page can rank on its own.' },
          { title: 'Project landing pages', desc: 'One page per project or tower for Meta and Google ads: hero with location and price band, configurations, amenities, floor plans, location advantages, RERA details and a sticky “Book site visit” button.' },
          { title: 'Plot & villa project pages', desc: 'Layout maps with plot sizes and facing, approvals and title information you choose to share, nearby infrastructure and a site-visit booking flow for weekend drives.' },
          { title: 'Broker & channel partner sites', desc: 'A brokerage website with listings by locality and budget, enquiry forms that route to the right agent, and simple pages you can update yourself.' },
          { title: 'Commercial & retail projects', desc: 'Office, retail and studio projects with unit sizes, rental or investment information you are allowed to publish, and a separate enquiry path for investors.' },
          { title: 'Microsites for launches', desc: 'Fast, single-purpose sites for a pre-launch or EOI phase, built in days and moved onto the main builder website after launch.' },
        ],
      },
      {
        type: 'prose',
        tag: 'Project landing pages',
        h2: 'What a real estate project landing page needs',
        paras: [
          'A project landing page has one job: turn an ad click into a qualified enquiry or a booked site visit. Everything on the page should help someone decide whether this project fits their budget and life — and nothing should distract them. These are the sections we include by default, in this order, because it matches the questions buyers ask:',
        ],
        bullets: [
          '**Hero:** project name, exact locality, configurations and the real starting price or price band, with “Book a site visit” and WhatsApp buttons',
          '**RERA block:** registration number and the official RERA website address in the header area and the footer',
          '**Configurations:** each BHK or plot size with carpet area, a floor plan image and its own enquiry button',
          '**Location:** an embedded map plus honest travel times to metro, expressway, schools, hospitals and offices',
          '**Amenities and specifications** with real renders, sample-flat photos or site photos — clearly labelled',
          '**Possession and construction status** with dated site photos, updated monthly',
          '**Builder trust:** delivered projects, years in business and approvals you can document',
          '**Short form:** name, phone, configuration and budget range — nothing more on the first step',
        ],
        after: [
          'Every page is built mobile-first, with images compressed for mobile data, so it opens fast for someone on 4G standing at a traffic signal. Slow pages lose property leads before the form even appears.',
        ],
      },
      {
        type: 'prose',
        tag: 'RERA',
        h2: 'RERA details and honest claims on every page',
        paras: [
          'Under the Real Estate (Regulation and Development) Act, 2016, registered projects must show the RERA registration number and the RERA website address in their advertisements, and state authorities such as UP RERA, Haryana RERA and TG RERA have issued their own instructions on how this appears. A website or landing page is advertising, so we design it in from the start rather than adding it as a footnote.',
        ],
        bullets: [
          'RERA number and website address on every project page, ad landing page and downloadable brochure',
          'Possession dates, prices and amenities written only from information you confirm in writing',
          'Renders and AI visualisations labelled as “artist’s impression” or “visualisation”, never shown as finished construction',
          'No “guaranteed returns”, “assured rental” or price-appreciation claims unless your legal team signs them off',
        ],
        after: [
          'Please confirm registration numbers and claims with your legal team — we build what you approve, and we will flag anything that looks risky.',
        ],
      },
      {
        type: 'prose',
        tag: 'Lead capture',
        h2: 'Lead capture that reaches sales in minutes',
        paras: [
          'In real estate, the speed of the first reply often decides who gets the site visit. A buyer who fills a form at 9 pm on a Saturday is usually comparing three projects that evening. The website is only half the job; the other half is what happens in the five minutes after the form is submitted.',
        ],
        bullets: [
          'Instant WhatsApp reply with the brochure, location pin and site-visit slots',
          'Leads pushed to your CRM or a shared Google Sheet, with the source campaign, ad and page recorded',
          'Separate enquiry paths for end-users, investors, NRIs and channel partners',
          'Call and WhatsApp clicks tracked in Google Analytics 4 and sent to Meta and Google Ads, so campaigns learn which leads became visits',
          'Spam and duplicate filtering so sales doesn’t waste time on junk numbers',
        ],
        after: [
          'This is the same approach behind our [Hyderabad villa plots campaign](/case-studies), where click-to-WhatsApp ads brought 39 WhatsApp enquiries in 6 days. Read more in [real estate lead generation in India](/blog/real-estate-lead-generation-india).',
        ],
      },
      {
        type: 'process',
        h2: 'From brief to a live project page',
        steps: [
          { title: 'Project brief', desc: 'Configurations, price band, RERA details, location advantages, buyer types and the sales process you follow today.' },
          { title: 'Structure & copy', desc: 'Page outline and copy in plain English (Hindi sections if you want them), approved by you and checked against your documents.' },
          { title: 'Design & build', desc: 'Mobile-first design, fast pages, forms, WhatsApp and CRM connection, tracking and schema markup.' },
          { title: 'Launch & ads', desc: 'Go live, connect Meta and Google campaigns, and test the full enquiry flow end to end.' },
          { title: 'Monthly updates', desc: 'Construction photos, price changes, new towers and page improvements based on lead quality.' },
        ],
      },
      {
        type: 'prose',
        tag: 'Cost',
        h2: 'How much does a real estate website cost?',
        paras: [
          'It depends on what you need: a single project landing page is a much smaller job than a builder website with ten projects, a channel-partner portal and NRI sections. We quote a fixed, written price after a short call, itemised by page and feature, so you know exactly what you are paying for. Hosting, domain and any CRM licences stay in your name.',
          'For general website pricing in India, see our [website development cost guide](/blog/website-development-cost-india).',
        ],
      },
      {
        type: 'prose',
        tag: 'Choosing',
        h2: 'One project page or a full builder website?',
        table: {
          caption: 'Which real estate website to build first',
          head: ['Your situation', 'Start with', 'Add later'],
          rows: [
            ['One launch, ads starting this month', 'A single project landing page', 'A company website once the launch settles'],
            ['Several running projects', 'Builder website with a page for each project', 'Separate ad pages for the priority project'],
            ['Broker or channel partner', 'A small site with locality and project pages', 'Listing filters when the inventory grows'],
            ['Plots or villas outside the city', 'A project page with a map and visit booking', 'Drone photos and progress updates'],
          ],
        },
        after: [
          'Our closest property-related build is the [WIPO Group investment portal](/portfolio/wipo-group), with listings and a wallet dashboard. For design-led work, see the [Morphic Spaces studio website](/portfolio/morphic-spaces). To compare platforms and see the handover list, visit [website development](/services/website-development).',
        ],
      },
      {
        type: 'faq',
        faqs: [
          ['What features should a real estate website have?', 'Location with a map, configurations, floor plans, a price band, RERA details, real site photos, a brochure and an enquiry button that opens WhatsApp or a short form. Portals with many projects also need search and filters.'],
          ['Do you build websites for brokers and channel partners?', 'Yes. A broker website groups projects by area and budget and sends each enquiry to your WhatsApp with the project name.'],
          ['What is the difference between a builder website and a project landing page?', 'A builder website presents your company and all your projects and is built for trust and search. A project landing page focuses on one project and one action — booking a site visit — and is built for ad traffic. Most developers need both.'],
          ['Do real estate websites need the RERA number?', 'Yes. Registered projects must show the RERA registration number and the RERA website address in advertisements, which includes websites and landing pages. We place them on every project page; please confirm the details with your legal team.'],
          ['Can leads go straight to our CRM and WhatsApp?', 'Yes. We connect forms to most real estate CRMs or a shared Google Sheet, send an instant WhatsApp reply to the buyer, and notify your sales team with the lead’s source.'],
          ['How long does a project landing page take?', 'Usually one to two weeks once content, renders and RERA details are ready. A full builder website with several projects takes longer and is planned in phases.'],
          ['Can you run the ads as well?', 'Yes. We run [Meta ads](/services/meta-ads) and [Google Ads](/services/google-ads) for real estate and build the landing pages to match each campaign.'],
          ['Will I own the website?', 'Yes. The domain, hosting, code and content are yours, and we hand over all logins.'],
        ],
      },
      {
        type: 'links',
        h2: 'Related services and guides',
        links: [
          { to: '/industries/real-estate', label: 'Real estate digital marketing' },
          { to: '/services/ai-video-ads-real-estate', label: 'AI video ads for real estate' },
          { to: '/services/website-development', label: 'Website development' },
          { to: '/services/meta-ads', label: 'Meta ads management' },
          { to: '/blog/real-estate-lead-generation-india', label: 'Real estate lead generation in India' },
          { to: '/blog/real-estate-leads-meta-ads', label: 'Better real estate leads from Facebook ads' },
          { to: '/locations/noida/website-development', label: 'Website development in Noida' },
          { to: '/locations/hyderabad/website-development', label: 'Website development in Hyderabad' },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  'ai-video-ads-real-estate': {
    banner: 'AI presenter ads and clearly labelled AI property walkthroughs for builders, plot sellers and brokers — in Hindi and English, sized for Instagram, Facebook and YouTube.',
    intro: {
      h2: 'Property video ads without waiting for a shoot',
      paras: [
        'Real estate sells on visuals and trust, but video is slow to make. A shoot needs the site to look finished, a presenter, a crew and good weather, and every new offer, tower or language means shooting again. Meanwhile your ads keep running the same tired creative and the cost per lead creeps up.',
        'Orizova Digital makes AI video ads for real estate: a presenter introducing your project in Hindi or English, AI-assisted walkthroughs and visualisations that are clearly labelled as such, and short launch and offer ads for plots, villas and apartments. We script every ad from your real project facts — location, configurations, price band, approvals — and put the RERA number on screen. The samples below are real ads we made for villa and plot projects in Hyderabad.',
      ],
    },
    blocks: [
      {
        type: 'cards',
        tag: 'Formats',
        h2: 'AI video ad formats for property',
        items: [
          { title: 'AI presenter project ad', desc: 'A UGC-style presenter explains the project, location, configurations and starting price in 20–40 seconds — the format behind most of our real estate tests.' },
          { title: 'AI property walkthrough', desc: 'A visualised walk from the gate to the home or plot, built from your renders, layout and site photos and labelled as a visualisation.' },
          { title: 'Plot & villa launch ad', desc: 'Short ads for launches, pre-launch EOIs and weekend site-visit drives, with the offer and dates on screen.' },
          { title: 'Location advantage ad', desc: 'Travel times to the metro, expressway, airport, schools and offices — stated factually, with a map.' },
          { title: 'NRI explainer', desc: 'A presenter answering common NRI questions about buying in India, reviewed by your legal team before it goes live.' },
          { title: 'Hindi & English versions', desc: 'One script produced in Hindi, English or Hinglish, so each audience sees the ad in the language they think in.' },
        ],
      },
      {
        type: 'prose',
        tag: 'Price',
        h2: 'What AI real estate video ads cost',
        paras: [
          '**AI video ads start from ₹1,299 per ad.** The starting price covers a short, scripted AI presenter ad with captions in one size. Walkthrough-style visualisations, several hooks, extra languages and monthly batches for multiple projects cost more, and you get a fixed, written quote before any work starts.',
          'Market ranges and what changes the price are explained in our [AI video cost guide](/blog/ai-video-production-cost-india).',
        ],
      },
      {
        type: 'prose',
        tag: 'From view to visit',
        h2: 'How AI video ads turn into site visits',
        paras: [
          'A video ad only matters if it brings people who visit the site. We plan the ad, the destination and the follow-up together, the same way we ran the [Hyderabad villa plots campaign](/case-studies) — click-to-WhatsApp ads that brought 39 WhatsApp enquiries in 6 days.',
        ],
        bullets: [
          'Price band and locality in the first seconds, so the wrong budget scrolls past',
          'Click-to-WhatsApp or a short lead form with two qualifying questions — see [click-to-WhatsApp ads](/blog/click-to-whatsapp-ads-india)',
          'An instant WhatsApp reply with brochure, location pin and site-visit slots',
          'Three to five hooks per script, so Meta can find the angle buyers respond to',
          'A matching [project landing page](/services/real-estate-website-development) when the ad needs more detail than a chat',
        ],
      },
      {
        type: 'prose',
        tag: 'Inside an ad',
        h2: 'A 30-second property ad, second by second',
        paras: ['Most viewers decide in the first few seconds. This is the order we normally script, and you can use it for your own videos too:'],
        table: {
          caption: 'Structure of a short real estate video ad',
          head: ['Time', 'On screen', 'What it must answer'],
          rows: [
            ['0–3 sec', 'Locality and starting price in large text', 'Is this for me?'],
            ['3–10 sec', 'Presenter or labelled walkthrough', 'What is being built, and where?'],
            ['10–18 sec', 'Plot sizes or flat types, with a simple map', 'Does it suit my family and commute?'],
            ['18–25 sec', 'Approval status and construction stage', 'Can I check that this is genuine?'],
            ['25–30 sec', 'RERA details and a WhatsApp button', 'What should I do next?'],
          ],
        },
      },
      {
        type: 'prose',
        tag: 'Honest by design',
        h2: 'AI labels, RERA and honest visuals',
        paras: [
          'Property buyers are spending life savings, so AI video has to be used carefully. India’s amended IT Rules (in force from 20 February 2026) require realistic AI-generated content to be labelled, Meta adds “AI info” labels to many AI-made ads, and RERA requires the registration number and RERA website in advertisements.',
        ],
        bullets: [
          'Every walkthrough or render-based scene is labelled as a visualisation, never shown as finished construction',
          'The AI presenter is presented as a presenter — never as a buyer, resident or “happy customer”',
          'RERA registration number and website on screen in every project ad',
          'Prices, possession dates and approvals only from documents you confirm',
          'No “guaranteed returns” or appreciation promises',
        ],
        after: ['For a longer guide to formats and rules, read [how to use AI videos in real estate marketing](/blog/ai-video-ads-real-estate-india).'],
      },
      {
        type: 'process',
        h2: 'From project brief to live ads',
        steps: [
          { title: 'Project brief', desc: 'Location, configurations, price band, RERA number, renders, site photos and buyer types.' },
          { title: 'Scripts & hooks', desc: 'Hindi or English scripts with three to five openings; you approve every claim.' },
          { title: 'Production', desc: 'AI presenter, walkthrough scenes, captions, music and the RERA and AI labels.' },
          { title: 'Launch', desc: 'Ads set up with click-to-WhatsApp or lead forms and the follow-up flow tested.' },
          { title: 'Refresh', desc: 'New hooks and offers every few weeks, based on which ads brought visits.' },
        ],
      },
      {
        type: 'faq',
        faqs: [
          ['How much do AI video ads for real estate cost?', 'Orizova’s AI video ads start from ₹1,299 per ad. Walkthrough-style visualisations, extra hooks, languages and monthly batches cost more, and you get a fixed, written quote before work starts.'],
          ['Can you make a walkthrough before the project is built?', 'Yes, as a visualisation based on your approved renders and layout. It is labelled as a visualisation or artist’s impression and is never presented as the finished project.'],
          ['Do AI property ads need the RERA number?', 'Yes. Registered projects must show the RERA registration number and RERA website in advertisements, including video ads. We add them on screen in every project ad.'],
          ['Can the ads be in Hindi?', 'Yes. We produce Hindi, English and Hinglish versions, with captions, and other Indian languages on request.'],
          ['Do you also run the ads?', 'Yes. We run [Meta ads for real estate](/industries/real-estate) with click-to-WhatsApp or lead forms and set up the follow-up. You can also buy the videos only.'],
          ['Do you work with projects outside Delhi NCR?', 'Yes. Our real samples are for projects in Hyderabad, and we work with builders and brokers across India. For Dubai and the UAE, see [AI video ads for Dubai real estate](/ai-video-ads-dubai-real-estate).'],
        ],
      },
      {
        type: 'links',
        h2: 'Related services and guides',
        links: [
          { to: '/industries/real-estate', label: 'Real estate digital marketing' },
          { to: '/services/real-estate-website-development', label: 'Real estate website development' },
          { to: '/services/ai-ugc-ads', label: 'AI UGC ads' },
          { to: '/ai-video-samples', label: 'AI video samples' },
          { to: '/ai-video-ads-dubai-real-estate', label: 'AI video ads for Dubai real estate' },
          { to: '/blog/ai-video-ads-real-estate-india', label: 'AI videos in real estate marketing' },
          { to: '/blog/real-estate-lead-generation-india', label: 'Real estate lead generation in India' },
          { to: '/locations/hyderabad/ai-video-production', label: 'AI video production in Hyderabad' },
          { to: '/locations/noida/ai-video-production', label: 'AI video production in Noida' },
        ],
      },
    ],
  },
};

export default realEstatePages;
