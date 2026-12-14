import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { SectionHead } from './ContentBlocks';
import { industryIcons as IND_ICON } from '../../data/site/industryIcons';
import { focusIndustries } from '../../data/site/siteIndex';
import { tone, toneStyle } from '../../utils/tone';

// City pages that show the "Industries we specialise in" block (our home market).
export const SPECIALIST_CITIES = ['noida'];

/** "Industries we specialise in" — links a city page to the 5 focus industry pages. */
const FocusIndustries = ({ city, lines = {} }) => (
  <div className="loc-block focus-ind">
    <SectionHead tag={`Specialists in ${city}`} h2="Industries we specialise in" />
    <p className="loc-text">
      We work with all kinds of businesses in {city}, but these five are where we know the customers, the search terms and the rules best.
    </p>
    <ul className="who-help-grid">
      {focusIndustries.map((f) => {
        const [Icon, c] = IND_ICON[f.slug] || [];
        return (
          <li key={f.slug}>
            <Link to={`/industries/${f.slug}`} className="who-help-card">
              {Icon && <span className={`ind-ico ${tone(c)}`} style={toneStyle(c)} aria-hidden="true"><Icon /></span>}
              <strong>{f.label}</strong>
              <span>{lines[f.slug] || f.line}</span>
              <span className="who-help-go">See how <FiArrowRight aria-hidden="true" /></span>
            </Link>
          </li>
        );
      })}
    </ul>
  </div>
);

export default FocusIndustries;
