/* Sends a website enquiry by email. Shared by the contact form and the
 * "Free Website & Google Visibility Audit" form.
 *
 * Delivery: Web3Forms (web3forms.com). The access key only lets a form send mail
 * to the inbox it was created for and is visible in every browser by design, so
 * it can live here. To use another inbox, change it below or set
 * REACT_APP_WEB3FORMS_KEY in Vercel and redeploy.
 *
 * Resolves on success; THROWS on any failure so the form can show a real
 * error message — never a fake "thank you".
 */
import { readCampaign } from './campaign';

export const FORM_KEY = process.env.REACT_APP_WEB3FORMS_KEY || '5e075eed-208f-459f-8c9b-63d4aca6782c';

/** fields: flat object of strings. subject: email subject line. */
const submitLead = async ({ subject, fields }) => {
  const page = typeof window !== 'undefined' ? window.location.href : '';
  const campaign = readCampaign(); // utm_*, gclid, fbclid, landing_page (may be empty)
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ access_key: FORM_KEY, subject, from_name: 'Orizova Digital website', page, ...campaign, ...fields }),
  });
  let data = {};
  try { data = await res.json(); } catch (e) { /* non-JSON reply = failure below */ }
  const ok = res.ok && (data.success === true || data.success === 'true');
  if (!ok) throw new Error((data && data.message) || `Form service replied ${res.status}`);
  return data;
};

export default submitLead;
