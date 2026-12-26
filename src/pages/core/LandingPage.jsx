import React from 'react';
import PageBanner, { splitHeading } from '../../components/common/PageBanner';
import PageTransition from '../../components/layout/PageTransition';
import CtaBand from '../../components/common/CtaBand';
import Seo from '../../components/seo/Seo';
import QuickAnswer from '../../components/content/QuickAnswer';
import {
  Blocks, CtaButtons, Inline, VideoSamples, collectFaqs, faqSchema, serviceSchema, aiVideoOffers, videoObjectSchema, videoIdsInBlocks,
} from '../../components/content/ContentBlocks';
import AiVideoForm from '../../components/common/AiVideoForm';
import { readRouteMeta } from '../../data/site/routeMeta';
import siteAnswers from '../../data/site/answers';
import landingPages, { GLOBAL_AREAS, SAMPLE_GROUPS } from '../../data/site/landingPages';
import { AI_VIDEO_CTA, AI_VIDEO_FORM_ID, AI_VIDEO_MESSAGE } from '../../data/site/aiVideo';
import { waLink } from '../../data/site/contact';
import OfferTop from '../../components/content/OfferBlocks';
import { offerFor } from '../../data/site/offers';
import NotFound from './NotFound';

const GLOBAL_MESSAGE = 'Hi Orizova, I am contacting you from outside India about a project.';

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
  const offer = offerFor(path);
  const message = offer ? offer.message : (page.global ? GLOBAL_MESSAGE : AI_VIDEO_MESSAGE);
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
            ...(offer && offer.priceText ? { offers: aiVideoOffers(path) } : {}),
            areaServed: page.global
              ? GLOBAL_AREAS.map((name) => ({ '@type': 'Country', name }))
              : { '@type': 'Country', name: 'India' },
          }),
          ...(faqs.length ? [faqSchema(faqs)] : []),
          ...videoObjectSchema([...sampleIds, ...videoIdsInBlocks(page.blocks)]),
        ]}
      />
      <PageBanner
        crumbs={crumbs} title={h1Main} highlight={h1Place} subtitle={page.banner}
        ctaLabel={ctaLabel} auditTo={formTo} waHref={waLink(message)} proof={!page.global} offer={offer}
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

          {offer && <OfferTop offer={offer} />}
          <Blocks blocks={page.blocks} offer={offer} />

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
