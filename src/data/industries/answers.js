// Answer-first summaries ("Quick answer" box) for AEO / GEO.
// Rules: lead with the direct answer, 40–80 words, name the brand and the
// place, facts only (no invented prices, numbers, clients or results).
// Rendered by components/content/QuickAnswer.jsx; also used for /llms.txt.
// Section: industry pages.

import moreIndustries from './more';
import focusIndustryPages from './focus';

const answers = {
  '/industries/restaurants-cafes': {
    q: 'How can restaurants and cafes get more customers online?',
    a: 'Restaurants and cafes get more walk-ins by keeping their Google Maps listing complete with photos and fresh reviews, posting reels consistently on Instagram, and running small local ads around offers and events. Orizova Digital handles Google Maps, reviews, Instagram reels and local ads for restaurants, cafes, bakeries and cloud kitchens.',
  },
  '/industries/finance-loan-agents': {
    q: 'How can loan agents and DSAs get quality leads online?',
    a: 'Loan agents and DSAs get quality leads by building trust first — a clear, transparent website and Google profile — then using Google search for people already looking for loans, Meta ads for reach, and fast WhatsApp follow-up, while staying compliant (for example, no bank logos without permission). Orizova Digital sets this up for loan agents, DSAs, insurance and financial advisors.',
  },
};

moreIndustries.forEach((ind) => { answers[`/industries/${ind.slug}`] = ind.answer; });
focusIndustryPages.forEach((ind) => { answers[`/industries/${ind.slug}`] = ind.answer; });

export default answers;
