import { META_RATES } from '../data/site/whatsappApi';

const clean = (v, max) => Math.min(max, Math.max(0, Number(v) || 0));

/** Completed orders are the checkouts that were NOT abandoned, so
 *  started = orders / (1 - abandonment). Inputs may be strings. */
export const recoveryEstimate = ({ orders, value, abandon, recover }) => {
  const done = clean(orders, 1e6);
  const a = clean(abandon, 95) / 100;
  const abandoned = (done * a) / (1 - a);
  const recovered = Math.round(abandoned * (clean(recover, 100) / 100)); // whole orders, so orders × value matches the total shown
  return { abandoned, recovered, sales: recovered * clean(value, 1e6), metaCost: abandoned * META_RATES.marketing };
};
