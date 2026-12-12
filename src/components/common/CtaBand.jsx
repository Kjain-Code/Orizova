import React from 'react';
import { m } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { SparkleDoodle, StarDoodle } from './Doodles';
import './CtaBand.css';

const CtaBand = ({
  title = "Let's Build Something Great",
  subtitle = "Tell us about your project and we reply on WhatsApp within 24 working hours.",
  buttonText = 'Get Free Audit',
  to = '/contact#audit',
}) => {
  return (
    <section className="cta-band">
      <div className="cta-band-shape shape-a" />
      <div className="cta-band-shape shape-b" />
      <SparkleDoodle className="cta-sparkle-1" color="var(--gold)" />
      <StarDoodle className="cta-sparkle-2" color="#fff" />
      <div className="container">
        <m.div
          className="cta-band-inner"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2>{title}</h2>
          <p>{subtitle}</p>
          <Link to={to} className="btn-gold" data-cta="cta_band_audit">
              {buttonText} <FiArrowRight />
            </Link>
        </m.div>
      </div>
    </section>
  );
};

export default CtaBand;
