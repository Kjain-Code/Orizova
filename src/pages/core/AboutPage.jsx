import React from 'react';
import QuickAnswer from '../../components/content/QuickAnswer';
import sectionAnswers from '../../data/site/answers';
import Seo, { SITE_URL } from '../../components/seo/Seo';
import { AboutHero } from '../../components/heroes/PageHeroes';
import { AboutStory, AboutValues, AboutServices, AboutWho } from '../../components/sections/About';
import { AtAGlance, HowWeWork } from '../../components/home/HomeSections';
import { ToolsStrip, Reviews } from '../../components/home/TrustSections';
import CtaBand from '../../components/common/CtaBand';
import PageTransition from '../../components/layout/PageTransition';
import { FactSheet } from '../../components/content/ContentBlocks';
import facts from '../../data/site/facts';

// Founder block: name is real (from the owner). The intro text is a visible
// [ADD …] placeholder until the owner writes it — never invent a bio.
const AboutPage = () => {
  return (
    <PageTransition>
      <Seo speakable
        page="about"
        breadcrumbs={[{ name: 'About', path: '/about' }]}
        schema={[{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: 'About Orizova Digital',
          url: `${SITE_URL}/about`,
          about: { '@id': `${SITE_URL}/#organization` },
        }]}
      />

      <AboutHero />
      <AboutStory />
      <AtAGlance />
      <AboutValues />
      <AboutServices />
      <HowWeWork />
      <AboutWho />
      <Reviews />
      <ToolsStrip />
      <section className="ab-facts content-section">
        <div className="container">
          <div className="loc-block founder">
            <span className="section-tag">Founder</span>
            <h2 className="section-title content-h2">Who runs Orizova Digital</h2>
            <p className="loc-text">
              Orizova Digital was founded by <strong>{facts.founders.join(', ')}</strong> and is based in {facts.basedIn}.
            </p>
            <p className="todo-ph">[ADD 2–3 lines from Kritika: background, why Orizova was started, and what clients can expect when working together]</p>
          </div>
          <QuickAnswer answers={sectionAnswers} path="/about" />
          <FactSheet />
        </div>
      </section>
      <CtaBand
        title="Let's Talk About Your Business"
        subtitle="Tell us what you sell and who you want to reach — we'll suggest the smallest set of work that brings enquiries."
      />
    </PageTransition>
  );
};

export default AboutPage;
