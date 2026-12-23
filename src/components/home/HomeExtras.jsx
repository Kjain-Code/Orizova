import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { industryIcons as IND_ICON } from '../../data/site/industryIcons';
import { industriesIndex as industries } from '../../data/site/industriesIndex';
import { postsIndex as posts } from '../../data/site/postsIndex';
import { focusIndustries } from '../../data/site/navIndex';
import BlogCards from '../common/BlogCards';
import { tone, toneStyle } from '../../utils/tone';
import './AreasServed.css';
import './HomeIndustries.css';

/* "Who we help" — the ONE industries section on the home page: the 5 focus
   industries as large cards (own accent colour, big icon, one-line outcome,
   equal heights) plus a link to all industries. Phones: a horizontal swipe
   row with scroll-snap, so cards never get cramped. */
export const HomeIndustries = () => (
  <section className="hi-section" aria-labelledby="hi-h">
    <div className="container">
      <div className="text-center">
        <span className="section-tag">Who we help</span>
        <h2 className="section-title" id="hi-h">Marketing Built for <span>Your Industry</span></h2>
        <p className="section-subtitle">Five industries we know inside out — in Noida, Delhi NCR and across India.</p>
      </div>
      <ul className="hi-grid" aria-label="Focus industries">
        {focusIndustries.map((f) => {
          const [Icon, c] = IND_ICON[f.slug] || [];
          return (
            <li key={f.slug} className="hi-cell">
              <Link to={`/industries/${f.slug}`} className={`hi-card ${tone(c)}`} style={toneStyle(c)}>
                {Icon && <span className="hi-ico" aria-hidden="true"><Icon /></span>}
                <h3 className="hi-name">{f.label}</h3>
                <p className="hi-line">{f.line}</p>
                <span className="hi-go">See how we help <FiArrowRight aria-hidden="true" /></span>
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="hi-foot">
        <Link to="/industries" className="hi-all">All {industries.length} industries <FiArrowRight aria-hidden="true" /></Link>
      </p>
    </div>
  </section>
);

export const LatestPosts = () => (
  <section className="areas-section areas-section--cream">
    <div className="container">
      <div className="text-center">
        <span className="section-tag">From the blog</span>
        <h2 className="section-title">Guides for <span>Business Owners</span></h2>
        <p className="section-subtitle">Plain-language answers on website costs, Google Maps, ads and more.</p>
      </div>
      <BlogCards items={posts.slice(0, 3)} />
      <div className="text-center mt-36">
        <Link to="/blog" className="btn-outline">Read all articles <FiArrowRight aria-hidden="true" /></Link>
      </div>
    </div>
  </section>
);
