import React from 'react';
import { Link } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa';
import { FiArrowRight, FiPhone } from 'react-icons/fi';
import CONTACT, { waLink } from '../../data/site/contact';
import projects from '../../data/work/projects';
import creativeWork from '../../data/work/creativeWork';
import { caseStudiesWithStats } from '../../data/work/caseStudies';
import { VideoGrid } from '../sections/CreativeWorkSections';
import Inline from './Inline';
import './OfferBlocks.css';

/* Enquiry pages (data/site/offers.js): real work and three steps right under
   the hero, and a WhatsApp + call row after the proof and after the FAQs. */

export const OfferCta = ({ offer, cta, title }) => (
  <div className="of-cta">
    {title && <p className="of-cta-title">{title}</p>}
    <a href={waLink(offer.message)} target="_blank" rel="noopener noreferrer" className="pb-btn pb-btn--wa" data-cta={cta}>
      <FaWhatsapp aria-hidden="true" /> WhatsApp us
    </a>
    <a href={`tel:${CONTACT.phoneTel}`} className="pb-btn pb-btn--call" data-cta={cta}>
      <FiPhone aria-hidden="true" /> Call us
    </a>
    {offer.priceText && <p className="of-price">{offer.priceText}</p>}
  </div>
);

const CaseProof = ({ slug }) => {
  const cs = caseStudiesWithStats.find((c) => c.slug === slug);
  if (!cs) return null;
  const shot = cs.proof[0];
  return (
    <div className="of-case">
      <div>
        <p className="of-case-big"><strong>{cs.big.value}</strong> {cs.big.label}</p>
        <p className="loc-text">{cs.type}, {cs.city} · {cs.period}. {cs.stats.map((s) => `${s.label}: ${s.value}`).join(' · ')}.</p>
        <p className="loc-text">{cs.note} Every business gets different results.</p>
        <Link to={`/case-studies#${cs.slug}`} className="loc-inline-link">See the full report <FiArrowRight aria-hidden="true" /></Link>
      </div>
      <figure>
        <img src={shot.small} alt={shot.caption} width="760" height="271" loading="lazy" decoding="async" />
        <figcaption>{shot.caption}</figcaption>
      </figure>
    </div>
  );
};

const SiteProof = ({ slugs }) => (
  <div className="cb-work">
    {slugs.map((s) => projects.find((p) => p.slug === s)).filter(Boolean).map((p) => (
      <Link key={p.id} to={`/portfolio/${p.slug}`} className="cb-work-card">
        <span className="cb-work-img"><img src={p.image} alt={`${p.title} website by Orizova Digital`} width="800" height="338" loading="lazy" decoding="async" /></span>
        <span className="cb-work-body"><span className="cb-work-tag">{p.industry}</span><strong>{p.title}</strong></span>
      </Link>
    ))}
  </div>
);

const OfferTop = ({ offer }) => {
  const { proof, steps } = offer;
  return (
    <div className="of">
      {proof && (
        <>
          <h2 className="sh-title">{proof.h2}</h2>
          {proof.text && <p className="loc-text"><Inline text={proof.text} /></p>}
          {proof.kind === 'case' && <CaseProof slug={proof.slug} />}
          {proof.kind === 'sites' && <SiteProof slugs={proof.slugs} />}
          {proof.kind === 'videos' && <VideoGrid items={proof.ids.map((id) => creativeWork.find((v) => v.id === id)).filter(Boolean)} />}
          <OfferCta offer={offer} cta="offer_after_proof" title="Want something like this for your business?" />
        </>
      )}
      {steps && (
        <>
          <h2 className="of-steps-title">How it works</h2>
          <ol className="of-steps">
            {steps.map(([t, d]) => <li key={t}><strong>{t}</strong><span>{d}</span></li>)}
          </ol>
        </>
      )}
    </div>
  );
};

export default OfferTop;
