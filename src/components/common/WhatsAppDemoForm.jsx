import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiCheckCircle, FiSend } from 'react-icons/fi';
import CONTACT, { waLink } from '../../data/site/contact';
import { WA_API_FORM_ID, WA_API_CTA } from '../../data/site/whatsappApi';
import submitLead from '../../utils/submitLead';
import { trackFormLead } from '../../utils/leadTracking';
import '../sections/Contact.css';
import './AuditForm.css';
import '../content/WhatsApp.css';

/* "Book a free demo" form for the WhatsApp Business API pages.
 * Name, business, WhatsApp number, store URL, monthly orders, store platform and
 * current WhatsApp use (last two optional), and a consent tick that also covers
 * sharing the details with the technology partner (see data/site/legal.js).
 * Same delivery as the other forms: submitLead → /thank-you, or a clear error
 * with a WhatsApp fallback. Email subject starts with "WhatsApp API demo". */

const WHAT_YOU_GET = [
  'A walkthrough of the inbox, broadcasts and bot builder',
  'The two or three flows worth starting with, and a plan that fits',
  'A list of the documents and access Meta will ask you for',
  'A custom quote in writing, with Meta’s charges shown separately',
];
export const CONSENT = 'I agree that Orizova Digital may contact me on WhatsApp, phone or email about this request, and may share these details with its technology partner for the demo and setup.';
const PLATFORMS = ['Shopify', 'WooCommerce', 'Other'];
const MONTHLY_ORDERS = ['No online orders yet', 'Under 100', '100 to 500', '501 to 2,000', 'More than 2,000'];
const WHATSAPP_USE = ['Not using it for business yet', 'WhatsApp on a personal number', 'WhatsApp Business app', 'WhatsApp Business API already'];

const Options = ({ list }) => [<option value="" key="">Select…</option>, ...list.map((o) => <option key={o}>{o}</option>)];

const WhatsAppDemoForm = ({ id = WA_API_FORM_ID, source = 'wa_demo_form', title = 'Book a free demo', store = false }) => {
  const [form, setForm] = useState({ name: '', business: '', whatsapp: '', store_url: '', platform: '', monthly_orders: '', whatsapp_use: '' });
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | sending | error
  const navigate = useNavigate();
  const fid = (n) => `${id}-${n}`;
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const waText = () => [
    'Hi Orizova, I want a free WhatsApp API demo.',
    `Name: ${form.name || '-'}`,
    `Business: ${form.business || '-'}`,
    form.store_url && `Store: ${form.store_url}`,
    form.platform && `Platform: ${form.platform}`,
    form.monthly_orders && `Monthly orders: ${form.monthly_orders}`,
    form.whatsapp_use && `WhatsApp today: ${form.whatsapp_use}`,
  ].filter(Boolean).join('\n');

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    const bot = e.currentTarget.elements.botcheck;
    if (bot && bot.checked) { navigate('/thank-you'); return; }
    setStatus('sending');
    try {
      await submitLead({
        subject: `WhatsApp API demo request: ${form.business || form.name}`,
        fields: { form: 'WhatsApp API demo', ...form, platform: form.platform || 'Not given', whatsapp_use: form.whatsapp_use || 'Not given', consent: `Yes: ${CONSENT}` },
      });
      trackFormLead({ service: 'WhatsApp API' }, source);
      navigate('/thank-you', { state: { name: form.name, source, topic: 'whatsapp-api' } });
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <section className="audit" id={id} aria-labelledby={`${id}-h`}>
      <div className="audit-copy">
        <h2 className="audit-title" id={`${id}-h`}>{title}</h2>
        <p className="audit-intro">Tell us about your business. We help you choose a plan and show you what the setup would need. The demo is free. Setup and support are provided by our technology partner.</p>
        <p className="audit-list-title">What you get</p>
        <ul className="audit-list">
          {WHAT_YOU_GET.map((c) => <li key={c}><FiCheckCircle aria-hidden="true" /> {c}</li>)}
        </ul>
      </div>

      <form className="contact-form audit-form" onSubmit={onSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor={fid('name')}>Your name *</label>
            <input id={fid('name')} name="name" type="text" autoComplete="name" required maxLength={80} value={form.name} onChange={onChange} placeholder="Full name" />
          </div>
          <div className="form-group">
            <label htmlFor={fid('business')}>Business name *</label>
            <input id={fid('business')} name="business" type="text" autoComplete="organization" required maxLength={120} value={form.business} onChange={onChange} placeholder="Your brand or company" />
          </div>
        </div>
        <div className="form-group">
          <label htmlFor={fid('whatsapp')}>WhatsApp number *</label>
          <input id={fid('whatsapp')} name="whatsapp" type="tel" autoComplete="tel" inputMode="tel" required pattern="[0-9+\s\-]{10,16}" title="A 10-digit mobile number, with or without +91" value={form.whatsapp} onChange={onChange} placeholder="+91 XXXXX XXXXX" />
        </div>
        <div className="form-group">
          <label htmlFor={fid('store')}>{store ? 'Store URL' : 'Store or website URL'} *</label>
          <input id={fid('store')} name="store_url" type="text" inputMode="url" autoComplete="url" autoCapitalize="none" required pattern="\s*\S+\.\S{2,}\s*" title="A web address, for example yourstore.com" maxLength={200} value={form.store_url} onChange={onChange} placeholder="yourstore.com" />
        </div>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor={fid('orders')}>Monthly orders *</label>
            <select id={fid('orders')} name="monthly_orders" required value={form.monthly_orders} onChange={onChange}><Options list={MONTHLY_ORDERS} /></select>
          </div>
          <div className="form-group">
            <label htmlFor={fid('platform')}>Store platform <span className="audit-opt">(optional)</span></label>
            <select id={fid('platform')} name="platform" value={form.platform} onChange={onChange}><Options list={PLATFORMS} /></select>
          </div>
        </div>
        <div className="form-group">
          <label htmlFor={fid('use')}>How do you use WhatsApp today? <span className="audit-opt">(optional)</span></label>
          <select id={fid('use')} name="whatsapp_use" value={form.whatsapp_use} onChange={onChange}><Options list={WHATSAPP_USE} /></select>
        </div>
        <label className="wa-consent" htmlFor={fid('consent')}>
          <input id={fid('consent')} name="consent" type="checkbox" required checked={consent} onChange={(e) => setConsent(e.target.checked)} />
          <span>{CONSENT} *</span>
        </label>
        <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp-field" />
        <button type="submit" className="btn-primary submit-btn" disabled={status === 'sending'}>
          <FiSend aria-hidden="true" /> {status === 'sending' ? 'Sending…' : WA_API_CTA}
        </button>
        <div aria-live="assertive">
          {status === 'error' && (
            <p className="form-error" role="alert">
              <strong>Your request could not be sent.</strong> Please try again in a moment,{' '}
              <a className="content-link" href={waLink(waText())} target="_blank" rel="noopener noreferrer">send it on WhatsApp</a>{' '}
              or call <a className="content-link" href={`tel:${CONTACT.phoneTel}`}>{CONTACT.phoneDisplay}</a>.
            </p>
          )}
        </div>
        <p className="form-note">We use these details for your demo, quote and setup. See our <a href="/privacy-policy" className="content-link">privacy policy</a>.</p>
      </form>
    </section>
  );
};

export default WhatsAppDemoForm;
