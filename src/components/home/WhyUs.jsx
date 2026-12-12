import React from 'react';
import { m } from 'framer-motion';
import { FiFileText, FiTarget, FiKey, FiBarChart2, FiShield, FiZap } from 'react-icons/fi';
import { SquiggleUnderline } from '../common/Doodles';
import { tone, toneStyle } from '../../utils/tone';
import './WhyUs.css';

/* One "why us" section on the home page (it replaces the old "growth
   partner", "measured, not guessed" and "why choose us" blocks). Max 6 cards. */
const reasons = [
  { icon: FiFileText, title: 'Fixed, Written Quotes', desc: 'Scope, timeline and price are agreed in writing before any work starts — no surprises.', color: '#D97706' },
  { icon: FiTarget, title: 'Every Enquiry Tracked', desc: 'Calls, WhatsApp clicks and forms are tracked with GA4, Search Console and the Meta Pixel from day one.', color: '#4C0E82' },
  { icon: FiBarChart2, title: 'Plain Monthly Reports', desc: 'What we did, enquiries from each channel and what we will change next — budgets move to what works.', color: '#16A34A' },
  { icon: FiKey, title: 'You Own Everything', desc: 'Domain, website, ad accounts, Google profile and data stay in your name — always.', color: '#8B5CF6' },
  { icon: FiZap, title: 'Fast, SEO-Ready Sites', desc: 'Every site ships mobile-first with clean code, schema and Search Console set up.', color: '#C2650C' },
  { icon: FiShield, title: 'Honest Marketing', desc: 'No fake reviews, spam links or promises of guaranteed rankings — and we say so if we can’t help.', color: '#E11D48' },
];

const WhyUs = () => {
  return (
    <section className="whyus-section">
      <div className="container">
        <m.div
          className="text-center"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <span className="section-tag">Why Choose Us</span>
          <h2 className="section-title">
            The <span>Orizova Advantage<SquiggleUnderline className="title-squiggle" /></span>
          </h2>
          <p className="section-subtitle">
            Clear quotes, tracked enquiries, honest reporting and quick replies on WhatsApp.
          </p>
        </m.div>

        <div className="whyus-grid">
          {reasons.map((reason, i) => (
            <m.div
              key={i}
              className="whyus-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -6, boxShadow: '0 12px 40px rgba(76,14,130,0.15)' }}
            >
              <div className={`whyus-icon ${tone(reason.color)}`} style={toneStyle(reason.color)}>
                <reason.icon size={24} aria-hidden="true" />
              </div>
              <h3>{reason.title}</h3>
              <p>{reason.desc}</p>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
