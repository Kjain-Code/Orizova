import React from 'react';
import QuickAnswer from '../../components/content/QuickAnswer';
import sectionAnswers from '../../data/work/answers';
import { useParams, Link } from 'react-router-dom';
import { FiExternalLink, FiArrowRight } from 'react-icons/fi';
import PageBanner from '../../components/common/PageBanner';
import PageTransition from '../../components/layout/PageTransition';
import CtaBand from '../../components/common/CtaBand';
import Seo, { SITE_URL } from '../../components/seo/Seo';
import { readRouteMeta } from '../../data/site/routeMeta';
import { CtaButtons, Inline, Prose, LinkChips } from '../../components/content/ContentBlocks';
import projects from '../../data/work/projects';
import { ScoreRings, psiUrl } from '../../components/sections/Projects';
import NotFound from '../core/NotFound';

// Contextual link from a case study to the matching industry page.
const INDUSTRY_LINKS = {
  'morphic-spaces': { to: '/industries/architects', label: 'Websites for architects & interior designers' },
  'wipo-group': { to: '/industries/finance-loan-agents', label: 'Digital marketing for finance businesses' },
  'orizova-digital': { to: '/services/ai-search-optimization', label: 'AI search optimization' },
};

const PortfolioDetail = () => {
  const { slug } = useParams();
  const p = projects.find((x) => x.slug === slug);
  if (!p) return <NotFound />;
  const path = `/portfolio/${p.slug}`;
  const crumbs = [{ name: 'Portfolio', path: '/portfolio' }, { name: p.title, path }];

  return (
    <PageTransition>
      <Seo speakable
        path={path}
        breadcrumbs={crumbs}
        schema={[{
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: `${p.title} website`,
          description: p.desc,
          url: `${SITE_URL}${path}`,
          ...(p.link ? { sameAs: p.link } : {}),
          creator: { '@id': `${SITE_URL}/#organization` },
          genre: p.category,
        }]}
      />
      <PageBanner crumbs={crumbs} title={`${p.title} —`} highlight={((readRouteMeta(path) || {}).h1 || '').split(' — ')[1] || 'Website Case Study'} subtitle={p.desc} chips={[p.industry, ...p.tags].slice(0, 5)} />
      <section className="loc-section content-section">
        <div className="container">
          <div className="loc-intro">
            <div>
              <img
                src={p.image}
                alt={`${p.title} website homepage designed and developed by Orizova Digital`}
                width="800"
                height="338"
                loading="lazy"
                decoding="async"
                className="pf-detail-shot"
              />
            </div>
            <aside className="loc-card">
              <h2>Project</h2>
              <ul className="loc-areas">
                {(p.scope || p.tags).map((t) => <li key={t}>{t}</li>)}
              </ul>
              {p.link && (
                <a href={p.link} target="_blank" rel="noopener noreferrer" className="btn-primary mt-20">
                  Visit live site <FiExternalLink aria-hidden="true" />
                </a>
              )}
            </aside>
          </div>
          <QuickAnswer answers={sectionAnswers} path={path} />

          <Prose tag="The brief" h2={p.own ? 'What we set out to do' : 'What the client needed'} paras={[p.brief]} />
          <Prose tag="What we built" h2="Key features of the website" bullets={p.built} />
          {(p.details || []).map((d) => <Prose key={d.h2} {...d} />)}
          <div className="loc-block content-prose">
            <span className="section-tag">Takeaway</span>
            <h2 className="section-title content-h2">What other businesses can learn</h2>
            <p className="loc-text"><Inline text={p.takeaway} /></p>
          </div>
          {(p.scores || p.results) && (
            <div className="loc-block pf-detail-results">
              <span className="section-tag">Results</span>
              <h2 className="section-title content-h2">Results you can check yourself</h2>
              {p.results && (
                <ul className="pf-results">
                  {p.results.map((r) => <li key={r}>{r}</li>)}
                </ul>
              )}
              {p.scores && (
                <div className="pf-detail-scores">
                  <div>
                    <h3>Mobile</h3>
                    <ScoreRings scores={p.scores} device="mobile" />
                  </div>
                  {p.scores.desktop && (
                    <div>
                      <h3>Desktop</h3>
                      <ScoreRings scores={p.scores} device="desktop" />
                    </div>
                  )}
                </div>
              )}
              {p.scores && (
                <p className="pf-score-note">
                  Google PageSpeed Insights, tested {p.scores.checked}. Scores can vary slightly between tests —{' '}
                  <a href={psiUrl(p.link)} target="_blank" rel="noopener noreferrer">run the test yourself <FiExternalLink aria-hidden="true" /></a>
                </p>
              )}
            </div>
          )}
          {p.clientResult && <Prose tag="Results" h2="Client results" paras={[p.clientResult]} />}
          {p.testimonial && <Prose tag="Client feedback" h2="What the client said" paras={[p.testimonial]} />}

          <div className="loc-block">
            <h2 className="section-title content-h2">Want a website like this?</h2>
            <CtaButtons />
          </div>
          <LinkChips
            h2="More projects"
            links={projects.filter((x) => x.slug !== p.slug).map((x) => ({ to: `/portfolio/${x.slug}`, label: x.title }))}
          />
          <LinkChips
            h2="Related services & industries"
            links={[
              { to: '/services/website-development', label: 'Website development service' },
              ...(INDUSTRY_LINKS[p.slug] ? [INDUSTRY_LINKS[p.slug]] : []),
              { to: '/portfolio', label: 'All portfolio projects' },
            ]}
          />
          <Link to="/contact" className="loc-inline-link mt-20">
            Get a quote for a similar website <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
      <CtaBand title="Let's build yours next" subtitle="Tell us about your business and we'll suggest the right website." />
    </PageTransition>
  );
};

export default PortfolioDetail;
