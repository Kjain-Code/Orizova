import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiCheckCircle, FiSend } from 'react-icons/fi';
import CONTACT from '../../data/site/contact';
import { AI_VIDEO_MESSAGE, AI_VIDEO_FORM_ID, AI_VIDEO_CTA } from '../../data/site/aiVideo';
import submitLead from '../../utils/submitLead';
import { trackFormLead } from '../../utils/leadTracking';
import '../sections/Contact.css';
import './AuditForm.css';

/* "Get a free AI video idea & quote" form (AI video pages only).
 * 4 fields: Name, Business, What the video is for, WhatsApp number.
 * Same delivery as the audit form: submitLead → /thank-you, or a clear error
 * with a WhatsApp fallback. Email subject starts with "AI Video". */

export const AI_VIDEO_PURPOSES = [
  'Instagram / Facebook ad',
  'Real estate project video',
  'Product or e-commerce video',
  'AI avatar / spokesperson video',
  'Explainer or brand video',
  'Other',
];

const WHAT_YOU_GET = [
  'A short idea for your video: hook, scenes and format',
  'Suggested length and where to use it (reels, ads, website)',
  'A fixed, written quote before any work starts',
  'An honest answer if a regular shoot would suit you better',
];

const AiVideoForm = ({ id = AI_VIDEO_FORM_ID, source = 'ai_video_quote_form', title = 'Get a free AI video idea & quote' }) => {
  const [form, setForm] = useState({ name: '', business: '', purpose: '', whatsapp: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | error
  const navigate = useNavigate();
  const fid = (n) => `${id}-${n}`;
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const waText = () => encodeURIComponent([
    AI_VIDEO_MESSAGE,
    `Name: ${form.name || '-'}`,
    `Business: ${form.business || '-'}`,
    form.purpose && `Video for: ${form.purpose}`,
  ].filter(Boolean).join('\n'));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (e.currentTarget.elements.botcheck && e.currentTarget.elements.botcheck.checked) { navigate('/thank-you'); return; }
    setStatus('sending');
    const subject = `AI Video quote request: ${form.business || form.name}${form.purpose ? ` — ${form.purpose}` : ''}`;
    try {
      await submitLead({ subject, fields: { form: 'AI Video idea & quote', ...form } });
      trackFormLead({ ...form, service: 'AI Video' }, source);
      navigate('/thank-you', { state: { name: form.name, source } });
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <section className="audit" id={id} aria-labelledby={`${id}-h`}>
      <div className="audit-copy">
        <span className="audit-kicker">Free idea · No obligation</span>
        <h2 className="audit-title" id={`${id}-h`}>{title}</h2>
        <p className="audit-intro">Tell us what the video is for. We reply on WhatsApp with an idea for your video and a fixed quote — free, with no obligation.</p>
        <p className="audit-list-title">What you get</p>
        <ul className="audit-list">
          {WHAT_YOU_GET.map((c) => <li key={c}><FiCheckCircle aria-hidden="true" /> {c}</li>)}
        </ul>
      </div>

      <form className="contact-form audit-form" onSubmit={onSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor={fid('name')}>Your name *</label>
            <input id={fid('name')} name="name" type="text" autoComplete="name" required value={form.name} onChange={onChange} placeholder="Full name" />
          </div>
          <div className="form-group">
            <label htmlFor={fid('business')}>Business name *</label>
            <input id={fid('business')} name="business" type="text" autoComplete="organization" required value={form.business} onChange={onChange} placeholder="e.g. your brand or project" />
          </div>
        </div>
        <div className="form-group">
          <label htmlFor={fid('purpose')}>What is the video for? *</label>
          <select id={fid('purpose')} name="purpose" required value={form.purpose} onChange={onChange}>
            <option value="">Choose one</option>
            {AI_VIDEO_PURPOSES.map((x) => <option key={x}>{x}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor={fid('whatsapp')}>WhatsApp number *</label>
          <input id={fid('whatsapp')} name="whatsapp" type="tel" autoComplete="tel" inputMode="tel" required pattern="[0-9+\s\-]{10,16}" title="A 10-digit mobile number, with or without +91" value={form.whatsapp} onChange={onChange} placeholder="+91 XXXXX XXXXX" />
        </div>
        <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp-field" />
        <button type="submit" className="btn-primary submit-btn" disabled={status === 'sending'}>
          <FiSend aria-hidden="true" /> {status === 'sending' ? 'Sending…' : AI_VIDEO_CTA}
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
        <p className="form-note">We only use your details to reply about your video. See our <a href="/privacy-policy" className="content-link">privacy policy</a>.</p>
      </form>
    </section>
  );
};

export default AiVideoForm;
