/* Sends a website enquiry by email. Shared by the contact form and the
 * "Free Website & Google Visibility Audit" form.
 *
 * SETUP (Vercel → Project → Settings → Environment Variables):
 *   REACT_APP_WEB3FORMS_KEY = <your access key from https://web3forms.com>
 *   (Production + Preview), then redeploy. Create React App bakes env vars in
 *   at BUILD time, so a redeploy is required after adding or changing it.
 *
 * Without the key the form falls back to FormSubmit (formsubmit.co), which
 * holds every submission until the one-time "Activate form" email sent to
 * CONTACT.email has been clicked.
 *
 * Resolves on success; THROWS on any failure so the form can show a real
 * error message — never a fake "thank you".
 */
import CONTACT from '../data/site/contact';
import { readCampaign } from './campaign';

export const FORM_KEY = process.env.REACT_APP_WEB3FORMS_KEY;

/** fields: flat object of strings. subject: email subject line. */
const submitLead = async ({ subject, fields }) => {
  const page = typeof window !== 'undefined' ? window.location.href : '';
  const campaign = readCampaign(); // utm_*, gclid, fbclid, landing_page (may be empty)
  let res;
  if (FORM_KEY) {
    res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ access_key: FORM_KEY, subject, from_name: 'Orizova Digital website', page, ...campaign, ...fields }),
    });
  } else {
    res = await fetch(`https://formsubmit.co/ajax/${CONTACT.email}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ _subject: subject, _template: 'table', _captcha: 'false', page, ...campaign, ...fields }),
    });
  }
  let data = {};
  try { data = await res.json(); } catch (e) { /* non-JSON reply = failure below */ }
  const ok = res.ok && (data.success === true || data.success === 'true');
  if (!ok) throw new Error((data && data.message) || `Form service replied ${res.status}`);
  return data;
};

export default submitLead;
