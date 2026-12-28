/* Remembers which ad or link brought the visitor, so an enquiry sent three
 * pages later still says where it came from. Kept in sessionStorage only for
 * this visit; the newest campaign link wins. */
const KEY = 'orz-campaign';
const PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid'];

export const readCampaign = () => {
  try { return JSON.parse(window.sessionStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
};

/** Call once when the site opens. */
export const captureCampaign = () => {
  try {
    const query = new URLSearchParams(window.location.search);
    const found = {};
    PARAMS.forEach((p) => { const v = query.get(p); if (v) found[p] = v.slice(0, 200); });
    if (Object.keys(found).length) {
      window.sessionStorage.setItem(KEY, JSON.stringify({ ...found, landing_page: window.location.pathname }));
    }
  } catch (e) { /* storage blocked: the page address is still sent */ }
};
