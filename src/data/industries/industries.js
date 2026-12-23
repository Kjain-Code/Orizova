// Industry pages: /industries/<slug>. Original copy, no invented results.
// name/short come from data/siteIndex.js (shared with nav/footer/home).
import { industryMeta, industriesIndex } from '../site/industriesIndex';
import moreIndustries from './more';
import focusIndustryPages from './focus';
import restaurants from './restaurants';

const industries = [
  /* ------------------------------------------------------------------ */
  { ...industryMeta['restaurants-cafes'], ...restaurants },

  /* ------------------------------------------------------------------ */
  {
    ...industryMeta['finance-loan-agents'],
    banner: 'Trust-first websites, compliant Google and Meta lead generation, and WhatsApp follow-up for loan agents, DSAs, insurance advisors and financial consultants.',
    intro: {
      h2: 'In finance, trust comes before the lead',
      paras: [
        'People looking for a home loan, business loan or insurance policy are cautious — and they should be. They have heard about fraud, hidden charges and pushy agents. Before they share their phone number, they want to know who you are, which lenders or companies you work with, and what the process looks like. We worked on the same question for WIPO Group: how to make [a fractional property portal](/portfolio/wipo-group) feel understandable to first-time users.',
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
