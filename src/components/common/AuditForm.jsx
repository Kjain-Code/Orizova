import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiCheckCircle, FiSend } from 'react-icons/fi';
import CONTACT from '../../data/site/contact';
import submitLead from '../../utils/submitLead';
import { trackFormLead } from '../../utils/leadTracking';
import '../sections/Contact.css';
import './AuditForm.css';

/* "Free Website & Google Visibility Audit" form.
 * - General version (home, /contact): Name, Business, Industry, City, WhatsApp, Website.
 * - Industry pages pass `industry`, so the dropdown is hidden and the industry
 *   is sent automatically (5 visible fields).
 * Sends through src/utils/submitLead.js → /thank-you on success, a clear
 * error message on failure. */

export const AUDIT_INDUSTRIES = [
  'Doctors & Clinics',
  'Real Estate',
  'Coaching & Education',
  'Interior Design & Architecture',
  'D2C / E-commerce',
  'Other',
];

const AUDIT_CHECKS = [
  'Your website on a phone: speed, clarity and how easy it is to contact you',
  'Your Google Business Profile and how you show up on Google Maps',
  'What people in your area search for, and whether they find you',
  'Your Instagram / ads setup, if you run them',
];

const NEXT_STEPS = [
  'We reply on WhatsApp within 24 working hours',
  'We review your website and Google listing, then send you the top fixes',
  'A fixed quote — only if you want our help',
];

const AuditForm = ({
  industry,
  id = 'audit',
  title = 'Get your Free Website & Google Visibility Audit',
  intro = 'Tell us a little about your business. We review your website, Google profile and local search presence, then send you the top fixes on WhatsApp — free, with no obligation.',
  source = 'audit_form',
}) => {
  const [form, setForm] = useState({ name: '', business: '', industry: industry || '', city: '', whatsapp: '', website: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | error
  const navigate = useNavigate();
  const fid = (n) => `${id}-${n}`;

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const waText = () => encodeURIComponent([
    `Hi Orizova, I want a free audit for my business.`,
    `Name: ${form.name || '-'}`,
    `Business: ${form.business || '-'}${form.industry ? ` (${form.industry})` : ''}`,
    form.city && `City: ${form.city}`,
    form.website && `Website: ${form.website}`,
  ].filter(Boolean).join('\n'));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (e.currentTarget.elements.botcheck && e.currentTarget.elements.botcheck.checked) { navigate('/thank-you'); return; }
    setStatus('sending');
    const subject = `Free audit request: ${form.business || form.name}${form.industry ? ` — ${form.industry}` : ''}${form.city ? ` (${form.city})` : ''}`;
    try {
      await submitLead({ subject, fields: { form: 'Free Website & Google Visibility Audit', ...form } });
      trackFormLead(form, source);
      navigate('/thank-you', { state: { name: form.name, source } });
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <section className="audit" id={id} aria-labelledby={`${id}-h`}>
      <div className="audit-copy">
        <span className="audit-kicker">Free audit · No obligation</span>
        <h2 className="audit-title" id={`${id}-h`}>{title}</h2>
        <p className="audit-intro">{intro}</p>
        <p className="audit-list-title">What we check</p>
        <ul className="audit-list">
          {AUDIT_CHECKS.map((c) => <li key={c}><FiCheckCircle aria-hidden="true" /> {c}</li>)}
        </ul>
        <p className="audit-list-title">What happens next</p>
        <ol className="audit-next">
          {NEXT_STEPS.map((c, i) => <li key={c}><span aria-hidden="true">{i + 1}</span>{c}</li>)}
        </ol>
      </div>

      <form className="contact-form audit-form" onSubmit={onSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor={fid('name')}>Your name *</label>
            <input id={fid('name')} name="name" type="text" autoComplete="name" required value={form.name} onChange={onChange} placeholder="Full name" />
          </div>
          <div className="form-group">
            <label htmlFor={fid('business')}>Business name *</label>
            <input id={fid('business')} name="business" type="text" autoComplete="organization" required value={form.business} onChange={onChange} placeholder="e.g. your clinic, firm or brand" />
          </div>
        </div>
        {!industry && (
          <div className="form-group">
            <label htmlFor={fid('industry')}>Industry</label>
            <select id={fid('industry')} name="industry" value={form.industry} onChange={onChange}>
              <option value="">Select your industry</option>
              {AUDIT_INDUSTRIES.map((x) => <option key={x}>{x}</option>)}
            </select>
          </div>
        )}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor={fid('city')}>City</label>
            <input id={fid('city')} name="city" type="text" autoComplete="address-level2" value={form.city} onChange={onChange} placeholder="e.g. Noida, Gurugram, Delhi" />
          </div>
          <div className="form-group">
            <label htmlFor={fid('whatsapp')}>WhatsApp number *</label>
            <input id={fid('whatsapp')} name="whatsapp" type="tel" autoComplete="tel" inputMode="tel" required pattern="[0-9+\s\-]{10,16}" title="A 10-digit mobile number, with or without +91" value={form.whatsapp} onChange={onChange} placeholder="+91 XXXXX XXXXX" />
          </div>
        </div>
        <div className="form-group">
          <label htmlFor={fid('website')}>Website <span className="audit-opt">(optional)</span></label>
          <input id={fid('website')} name="website" type="text" inputMode="url" autoComplete="url" value={form.website} onChange={onChange} placeholder="yourwebsite.com or Instagram link" />
        </div>
        <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp-field" />
        <button type="submit" className="btn-primary submit-btn" disabled={status === 'sending'}>
          <FiSend aria-hidden="true" /> {status === 'sending' ? 'Sending…' : 'Get Free Audit'}
        </button>
        <div aria-live="assertive">
          {status === 'error' && (
            <p className="form-error" role="alert">
              <strong>Sorry, your request could not be sent.</strong> Please try again in a moment, or{' '}
              <a className="content-link" href={`https://wa.me/${CONTACT.whatsappNumber}?text=${waText()}`} target="_blank" rel="noopener noreferrer">send it on WhatsApp</a>{' '}
              or call <a className="content-link" href={`tel:${CONTACT.phoneTel}`}>{CONTACT.phoneDisplay}</a>.
            </p>
          )}
        </div>
        <p className="form-note">We only use your details to send your audit. See our <a href="/privacy-policy" className="content-link">privacy policy</a>.</p>
      </form>
    </section>
  );
};

export default AuditForm;
