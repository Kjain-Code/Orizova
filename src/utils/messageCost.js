import { FREE_SERVICE, META_RATES } from '../data/site/whatsappApi';

/** Meta's charge in rupees, before GST, for one month and one business number. */
export const messageCost = ({ marketing = 0, utility = 0, service = 0 }) => ({
  marketing: marketing * META_RATES.marketing,
  utility: utility * META_RATES.utility,
  service: Math.max(0, service - FREE_SERVICE) * META_RATES.service,
});
