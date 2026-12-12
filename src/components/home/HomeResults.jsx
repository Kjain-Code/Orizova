import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiMessageCircle, FiTrendingUp } from 'react-icons/fi';
import { caseStudiesWithStats as studies } from '../../data/work/caseStudies';
import './HomeResults.css';

/* Real proof for the home page. Every number comes from
   src/data/work/caseStudies.js — nothing is typed here. */

const adsStudy = studies.find((s) => s.kind !== 'seo');
const seoStudy = studies.find((s) => s.kind === 'seo');

/** One-line proof for the hero, e.g.
 *  "39 WhatsApp enquiries in 6 days · ~₹2.6K ad spend (Real Estate, Meta Ads)" */
export const heroProof = adsStudy
  ? {
    text: `${adsStudy.enquiries} WhatsApp enquiries in ${adsStudy.days} days · ${adsStudy.spendText} ad spend`,
    note: `${adsStudy.industry}, ${adsStudy.service ? adsStudy.service.label : 'ads'}`,
  }
  : null;

const Card = ({ cs, Icon, accent }) => (
  <Link to={`/case-studies#${cs.slug}`} className={`hr-card hr-card--${accent}`}>
    <span className="hr-card-top">
      <span className="hr-ico" aria-hidden="true"><Icon /></span>
      <span className="hr-meta">{cs.industry} · {cs.type} · {cs.city}</span>
    </span>
    <strong className="hr-big">{cs.big.value}</strong>
    <span className="hr-big-label">{cs.big.label}</span>
    <ul className="hr-stats">
      {cs.stats.map((s) => (
        <li key={s.label}><b>{s.value}</b><span>{s.label}</span></li>
      ))}
    </ul>
    <span className="hr-period">{cs.period}</span>
    <span className="hr-go">See the full case study <FiArrowRight aria-hidden="true" /></span>
  </Link>
);

const HomeResults = () => {
  if (!adsStudy && !seoStudy) return null;
  return (
    <section className="hr-results" aria-labelledby="hr-results-h">
      <div className="container">
        <div className="text-center">
          <span className="section-tag">Real results</span>
          <h2 className="section-title" id="hr-results-h">Real Campaigns, <span>Real Numbers</span></h2>
          <p className="section-subtitle">Straight from Meta Ads Manager and Google Search Console — screenshots on the case studies page.</p>
        </div>
        <div className="hr-grid">
          {adsStudy && <Card cs={adsStudy} Icon={FiMessageCircle} accent="orange" />}
          {seoStudy && <Card cs={seoStudy} Icon={FiTrendingUp} accent="purple" />}
        </div>
        <div className="text-center hr-all">
          <Link to="/case-studies" className="btn-outline">View case studies <FiArrowRight aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
};

export default HomeResults;
