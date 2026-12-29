import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { waLink, AUDIT_MESSAGE } from '../../data/site/contact';
import './AuditForm.css';

/* Compact "Get Free Audit" call-out for blog posts and city pages.
   `industry` = { slug, name } adds a link to the matching industry page;
   `auditTo` overrides where the button goes (default: that page's form). */
const AuditCtaBox = ({
  title = 'Want to know why your website isn’t bringing enquiries?',
  text = 'Get a free Website & Google Visibility Audit. We check your site, Google Maps listing and local search, then send you the top fixes on WhatsApp.',
  industry,
  auditTo,
  cta = 'audit_box',
  message = AUDIT_MESSAGE,
  kicker = 'Free audit',
  buttonText = 'Get Free Audit',
}) => (
  <aside className="audit-box" data-cta={cta}>
    <div className="audit-box-copy">
      <p className="audit-box-kicker">{kicker}</p>
      <p className="audit-box-title">{title}</p>
      <p className="audit-box-text">
        {text}
        {industry && (
          <> See how we help <Link to={`/industries/${industry.slug}`}>{industry.name}</Link>.</>
        )}
      </p>
    </div>
    <div className="audit-box-actions">
      <Link to={auditTo || (industry ? `/industries/${industry.slug}#audit` : '/contact#audit')} className="audit-box-btn">
        {buttonText} <FiArrowRight aria-hidden="true" />
      </Link>
      <a href={waLink(message)} target="_blank" rel="noopener noreferrer" className="audit-box-btn audit-box-btn--ghost">
        <FaWhatsapp aria-hidden="true" /> WhatsApp
      </a>
    </div>
  </aside>
);

export default AuditCtaBox;
