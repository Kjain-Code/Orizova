// Industry pages: /industries/<slug>. Original copy, no invented results.
// name/short come from data/siteIndex.js (shared with nav/footer/home).
import { industryMeta, industriesIndex } from '../site/siteIndex';
import moreIndustries from './more';
import focusIndustryPages from './focus';

const industries = [
  /* ------------------------------------------------------------------ */
  {
    ...industryMeta['restaurants-cafes'],
    banner: 'Google Maps visibility, reviews, Instagram reels, websites and local ads for restaurants, cafes, bakeries and cloud kitchens across India.',
    intro: {
      h2: 'Get discovered, get visited, get talked about',
      paras: [
        'Food businesses are chosen fast. Someone searches "cafe near me" or scrolls past a reel, looks at photos and ratings for a few seconds, and decides where to go tonight. If your Google profile has old photos, wrong timings or unanswered reviews — or your Instagram has not been updated in months — they pick somewhere else.',
        'We help restaurants and cafes keep their digital storefront fresh: an accurate and attractive Google profile, steady reviews, reels that show the food and the vibe, and ads that reach people within a short drive of your outlet.',
      ],
    },
    blocks: [
      {
        type: 'cards',
        tag: 'What we do',
        h2: 'Marketing services for food businesses',
        items: [
          { title: 'Google Maps & reviews', desc: 'Menu, photos, timings, reservation link and replies to every review.', to: '/services/local-seo' },
          { title: 'Instagram & reels', desc: 'Food close-ups, kitchen moments, events and behind-the-scenes content.', to: '/services/social-media-marketing' },
          { title: 'Reel editing', desc: 'Fast-cut reels from footage your team shoots during service.', to: '/services/video-editing' },
          { title: 'Local Meta ads', desc: 'Ads for launches, weekend offers and events within a few kilometres.', to: '/services/meta-ads' },
          { title: 'Restaurant website', desc: 'Menu, reservations, private dining, delivery links and directions.', to: '/services/website-development' },
          { title: 'Branding', desc: 'Logo, menu design, packaging and signage artwork.', to: '/services/branding-designing' },
        ],
      },
      {
        type: 'prose',
        tag: 'Restaurants',
        h2: 'For restaurants and family dining',
        paras: [
          'Restaurants depend on repeat customers and occasions — birthdays, family dinners, office parties. Your Google profile and website should make it easy to see the menu, check prices, book a table or enquire about group bookings. Reviews mentioning specific dishes help you appear for searches like "best biryani near me".',
        ],
      },
      {
        type: 'prose',
        tag: 'Cafes',
        h2: 'For cafes, bakeries and dessert places',
        paras: [
          'Cafes compete on experience as much as food. Instagram reels of the space, latte art, new menu drops, live music nights and community events give people a reason to visit — and to tag you. A consistent visual identity across cups, packaging and posts makes the cafe memorable. Our [Instagram ideas for cafes and restaurants](/blog/instagram-ideas-restaurants-cafes) has practical content ideas.',
        ],
      },
      {
        type: 'process',
        h2: 'How we work with restaurants and cafes',
        steps: [
          { title: 'Audit', desc: 'Google profile, delivery app listings, Instagram and reviews.' },
          { title: 'Fix the basics', desc: 'Correct info, fresh photos, menu and reservation links.' },
          { title: 'Content routine', desc: 'Monthly reels and posts planned around your calendar.' },
          { title: 'Local ads', desc: 'Short, targeted campaigns for launches and events.' },
          { title: 'Review & improve', desc: 'Reviews, footfall signals and what content worked.' },
        ],
      },
      {
        type: 'faq',
        faqs: [
          ['How can my restaurant rank higher on Google Maps?', 'Keep your profile complete and accurate, add fresh photos, collect genuine reviews regularly and reply to them, and make sure your website matches the same name, address and phone.'],
          ['Do restaurants need a website if they are on Zomato and Swiggy?', 'Delivery apps cover ordering, but your own website helps with reservations, private events, catering enquiries and Google search — without commission.'],
          ['How often should a cafe post on Instagram?', 'Consistency beats volume. A few good reels and posts each week, plus stories during service, is a realistic routine for most cafes.'],
          ['Do you shoot food content?', 'We guide your team on what to shoot and edit the footage; professional shoots can be arranged separately.'],
          ['Can ads bring walk-ins?', 'Yes. Local Meta ads around your outlet work well for launches, offers and events, especially combined with a strong Google profile.'],
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    ...industryMeta['finance-loan-agents'],
    banner: 'Trust-first websites, compliant Google and Meta lead generation, and WhatsApp follow-up for loan agents, DSAs, insurance advisors and financial consultants.',
    intro: {
      h2: 'In finance, trust comes before the lead',
      paras: [
        'People looking for a home loan, business loan or insurance policy are cautious — and they should be. They have heard about fraud, hidden charges and pushy agents. Before they share their phone number, they want to know who you are, which lenders or companies you work with, and what the process looks like.',
        'We help loan agents, DSAs and financial advisors build that trust online first: a clear, professional website with honest disclosures, a strong Google profile, and lead campaigns that follow financial-services rules — so the enquiries you get are serious, and your ad accounts stay safe.',
      ],
    },
    blocks: [
      {
        type: 'cards',
        tag: 'What we do',
        h2: 'Marketing services for financial professionals',
        items: [
          { title: 'Professional website', desc: 'Services, process, documents checklist, EMI calculator, disclosures and enquiry form.', to: '/services/website-development' },
          { title: 'Google search ads', desc: 'Campaigns for specific loan types and locations, within Google’s financial-services policy.', to: '/services/google-ads' },
          { title: 'Meta lead ads', desc: 'Qualifying forms for loan type, amount range, city and employment type.', to: '/services/meta-ads' },
          { title: 'Local SEO', desc: 'Google Business Profile and reviews for your office location.', to: '/services/local-seo' },
          { title: 'LinkedIn & content', desc: 'Helpful explainers on eligibility, documents and process.', to: '/services/social-media-marketing' },
          { title: 'WhatsApp follow-up', desc: 'Fast first response with a documents checklist.' },
        ],
      },
      {
        type: 'prose',
        tag: 'Compliance',
        h2: 'Staying compliant in financial marketing',
        bullets: [
          'Never promise guaranteed approval, "lowest interest rate" or instant disbursal unless it is genuinely true and documented',
          'Show lender or insurer tie-ups only if you are formally authorised — logos without permission damage trust and can create legal problems',
          'Mention that final approval and rates are decided by the lender',
          'Follow Meta’s Special Ad Category for credit and Google’s financial-services verification where it applies',
          'Protect customer data: collect only what you need, and secure where leads are stored',
        ],
      },
      {
        type: 'process',
        h2: 'How we work with loan agents and advisors',
        steps: [
          { title: 'Understand your products', desc: 'Loan types, partner lenders, areas and ideal customers.' },
          { title: 'Build trust assets', desc: 'Website, Google profile, disclosures and FAQs.' },
          { title: 'Lead generation', desc: 'Compliant search and social campaigns with qualifying forms.' },
          { title: 'Follow-up flow', desc: 'Quick WhatsApp response and document collection.' },
          { title: 'Optimise', desc: 'Track which campaigns lead to files logged and disbursals.' },
        ],
      },
      {
        type: 'links',
        h2: 'Related',
        links: [
          { to: '/blog/loan-agent-lead-generation', label: 'How loan agents get leads online' },
          { to: '/services/google-ads', label: 'Google Ads' },
          { to: '/services/meta-ads', label: 'Meta Ads' },
        ],
      },
      {
        type: 'faq',
        faqs: [
          ['Can loan agents run Facebook and Google ads?', 'Yes, within platform rules. Credit ads on Meta use a Special Ad Category with limited targeting, and Google may require financial-services verification in India. We set campaigns up accordingly.'],
          ['How do I get better-quality loan leads?', 'Ask qualifying questions (loan type, amount, city, income type), mention eligibility basics in the ad, and respond within minutes.'],
          ['Do I need a website if I get leads from ads?', 'A professional website increases trust and conversion rates, and it is often expected by ad platforms for financial services.'],
          ['Can I show bank logos on my website?', 'Only if you have formal authorisation from those banks or NBFCs. Otherwise describe your services without their branding.'],
          ['Do you work with insurance advisors and CAs too?', 'Yes. The same trust-first approach works for insurance, investment and accounting professionals.'],
        ],
      },
    ],
  },
];

// Newer industries live in ./more (one file per industry).
moreIndustries.forEach(({ answer, meta, ...ind }) => industries.push({ ...industryMeta[ind.slug], ...ind }));
// The 5 focus industries (Noida / Delhi NCR landing pages) live in ./focus.
focusIndustryPages.forEach(({ answer, ...ind }) => industries.push({ ...industryMeta[ind.slug], ...ind }));

// Keep the same order as industriesIndex (grouped), so hubs and nav match.
const order = industriesIndex.map((i) => i.slug);
industries.sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));

export default industries;
