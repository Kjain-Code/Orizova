import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { waLink } from '../../data/site/contact';
import { AI_VIDEO_MESSAGE, AI_VIDEO_CTA } from '../../data/site/aiVideo';
import './AuditForm.css';

/* Compact "free AI video idea & quote" call-out — the AI video version of
   AuditCtaBox. `to` points at the AiVideoForm on the same page. */
const AiVideoCtaBox = ({
  to,
  title = 'Planning an AI video?',
  text = 'Tell us what the video is for and we’ll send a free idea and a fixed quote on WhatsApp.',
  cta = 'ai_video_box',
  message = AI_VIDEO_MESSAGE,
}) => (
  <aside className="audit-box" data-cta={cta}>
    <div className="audit-box-copy">
      <p className="audit-box-kicker">Free AI video idea</p>
      <p className="audit-box-title">{title}</p>
      <p className="audit-box-text">{text}</p>
    </div>
    <div className="audit-box-actions">
      <Link to={to} className="audit-box-btn">
        {AI_VIDEO_CTA} <FiArrowRight aria-hidden="true" />
      </Link>
      <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className="audit-box-btn audit-box-btn--ghost">
        <FaWhatsapp aria-hidden="true" /> WhatsApp
      </a>
    </div>
  </aside>
);

export default AiVideoCtaBox;
