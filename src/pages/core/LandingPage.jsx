import React from 'react';
import PageBanner, { splitHeading } from '../../components/common/PageBanner';
import PageTransition from '../../components/layout/PageTransition';
import CtaBand from '../../components/common/CtaBand';
import Seo, { SITE_URL } from '../../components/seo/Seo';
import QuickAnswer from '../../components/content/QuickAnswer';
import {
  Blocks, CtaButtons, Inline, VideoSamples, collectFaqs, faqSchema, serviceSchema, aiVideoOffers,
} from '../../components/content/ContentBlocks';
import AiVideoForm from '../../components/common/AiVideoForm';
import { readRouteMeta } from '../../data/site/routeMeta';
import siteAnswers from '../../data/site/answers';
import landingPages, { GLOBAL_AREAS, SAMPLE_GROUPS } from '../../data/site/landingPages';
import creativeWork from '../../data/work/creativeWork';
import { AI_VIDEO_CTA, AI_VIDEO_FORM_ID, AI_VIDEO_MESSAGE } from '../../data/site/aiVideo';
import { waLink } from '../../data/site/contact';
import NotFound from './NotFound';

const GLOBAL_MESSAGE = 'Hi Orizova, I am contacting you from outside India about a project.';

// Upload dates = when each video was first published on this site (git history).
const VIDEO_DATES = { 11: '2026-10-02', 12: '2026-11-21', 13: '2026-11-21', 14: '2026-12-02', 15: '2026-12-02', 18: '2026-12-08', 19: '2026-12-08', 20: '2026-12-08' };
const abs = (u) => (/^https?:/.test(u) ? u : `${SITE_URL}${u && u.startsWith('/') ? '' : '/'}${u}`);

const videoObjects = (ids) => ids
  .map((id) => creativeWork.find((v) => v.id === id))
  .filter((v) => v && v.video)
  .map((v) => ({
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: `${v.title} — ${v.client}`,
    description: `${v.title}: an AI video ad made by Orizova Digital for ${v.client}.`,
    thumbnailUrl: [abs(v.poster)],
    contentUrl: abs(v.video),
    uploadDate: VIDEO_DATES[v.id] || '2026-12-14',
    publisher: { '@id': `${SITE_URL}/#organization` },
  }));

const LandingPage = ({ slug }) => {
  const page = landingPages[slug];
  if (!page) return <NotFound />;

  const path = `/${slug}`;
  const route = readRouteMeta(path) || {};
  const [h1Main, h1Place] = splitHeading(route.h1 || page.crumb, / (?=for [A-Z]|in [A-Z]|— )/);
  const crumbs = [{ name: page.crumb, path }];
  const faqs = collectFaqs(page.blocks);
  const formTo = `${path}#${AI_VIDEO_FORM_ID}`;
  const sampleIds = page.samples ? SAMPLE_GROUPS.flatMap((g) => g.ids) : [];
  const message = page.global ? GLOBAL_MESSAGE : AI_VIDEO_MESSAGE;
  const ctaLabel = page.global ? 'Get a Free Plan & Quote' : AI_VIDEO_CTA;

  return (
    <PageTransition>
      <Seo speakable
        path={path}
        breadcrumbs={crumbs}
        schema={[
          serviceSchema({
            name: route.h1 || page.crumb,
            description: route.description,
            path,
            serviceType: route.h1 || page.crumb,
            areaServed: page.global
              ? GLOBAL_AREAS.map((name) => ({ '@type': 'Country', name }))
              : { '@type': 'Country', name: 'India' },
            ...(page.aiVideo ? { offers: aiVideoOffers(path) } : {}),
          }),
          ...(faqs.length ? [faqSchema(faqs)] : []),
          ...videoObjects(sampleIds),
        ]}
      />
      <PageBanner
        crumbs={crumbs} title={h1Main} highlight={h1Place} subtitle={page.banner}
        ctaLabel={ctaLabel} auditTo={formTo} waHref={waLink(message)} proof={!page.global}
      />

      <section className="loc-section content-section">
        <div className="container">
          <div className="loc-block">
            <h2 className="section-title content-h2">{page.intro.h2}</h2>
            {page.intro.paras.map((p) => <p className="loc-text" key={p.slice(0, 30)}><Inline text={p} /></p>)}
            <CtaButtons label={ctaLabel} auditTo={formTo} message={message} />
          </div>
          <QuickAnswer answers={siteAnswers} path={path} />

          {page.samples && SAMPLE_GROUPS.map((g) => (
            <div id={g.id} key={g.id}>
              <VideoSamples ids={g.ids} tag="AI video samples" h2={g.h2} intro={g.intro} />
            </div>
          ))}

          <Blocks blocks={page.blocks} />

          <AiVideoForm
            source={`landing_form_${slug}`}
            global={!!page.global}
            title={page.global ? 'Tell us about your project' : 'Get a free AI video idea & quote'}
            intro={page.global ? 'Share a few details and we reply within one working day with a short plan and a quote in USD — free, with no obligation.' : undefined}
          />
        </div>
      </section>

      <CtaBand
        title={page.global ? 'Let’s talk about your project' : 'Want an AI video like these?'}
        subtitle={page.global ? 'Email, WhatsApp or Zoom — pricing on request in USD.' : 'Tell us what you sell — we’ll send a free idea and a fixed quote.'}
        buttonText={ctaLabel}
        to={formTo}
      />
    </PageTransition>
  );
};

export default LandingPage;
