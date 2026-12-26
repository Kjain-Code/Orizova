import React from 'react';
import QuickAnswer from '../../components/content/QuickAnswer';
import AuditCtaBox from '../../components/common/AuditCtaBox';
import AiVideoCtaBox from '../../components/common/AiVideoCtaBox';
import AiVideoForm from '../../components/common/AiVideoForm';
import { AI_VIDEO_MESSAGE, AI_VIDEO_CTA, AI_VIDEO_FORM_ID } from '../../data/site/aiVideo';
import { waLink } from '../../data/site/contact';
import FocusIndustries, { SPECIALIST_CITIES } from '../../components/content/FocusIndustries';
import sectionAnswers from '../../data/locations/answers';
import { Link, useParams } from 'react-router-dom';
import { FiMapPin } from 'react-icons/fi';
import PageBanner, { splitHeading } from '../../components/common/PageBanner';
import PageTransition from '../../components/layout/PageTransition';
import CtaBand from '../../components/common/CtaBand';
import Seo from '../../components/seo/Seo';
import { readRouteMeta } from '../../data/site/routeMeta';
import {
  Blocks, CtaButtons, RelatedGuides, Inline, LinkChips, collectFaqs, faqSchema, serviceSchema, socialOffers, aiVideoOffers, hasPricing, videoObjectSchema,
} from '../../components/content/ContentBlocks';
import cityServices from '../../data/locations/cityServices';
import locations from '../../data/locations/locations';
import { allServices as services } from '../../data/services/services';
import OfferTop from '../../components/content/OfferBlocks';
import { offerFor, offerVideoIds } from '../../data/site/offers';
import NotFound from '../core/NotFound';

const CityServicePage = () => {
  const { city, service } = useParams();
  const page = cityServices.find((c) => c.city === city && c.service === service);
  const loc = locations.find((l) => l.slug === city);
  const svc = services.find((s) => s.slug === service);
  if (!page || !loc || !svc) return <NotFound />;

  const path = `/locations/${city}/${service}`;
  // AI video pages offer a free AI video idea & quote instead of the website audit.
  const aiVideo = service === 'ai-video-production';
  const aiTo = `${path}#${AI_VIDEO_FORM_ID}`;
  const aiBanner = aiVideo ? { ctaLabel: AI_VIDEO_CTA, auditTo: aiTo, waHref: waLink(AI_VIDEO_MESSAGE) } : {};
  const offer = offerFor(path);
  const route = readRouteMeta(path) || {};
  const [h1Main, h1Place] = splitHeading(route.h1 || page.label, / (?=in [A-Z])/);
  const faqs = collectFaqs(page.blocks);
  const crumbs = [
    { name: 'Locations', path: '/locations' },
    { name: `Digital agency in ${loc.city}`, path: `/locations/${loc.slug}` },
    { name: page.label, path },
  ];
  const sameServiceOtherCities = cityServices.filter((c) => c.service === service && c.city !== city);
  const otherServiceSameCity = cityServices.filter((c) => c.city === city && c.service !== service);

  return (
    <PageTransition>
      <Seo speakable
        path={path}
        breadcrumbs={crumbs}
        schema={[
          serviceSchema({
            name: route.h1 || page.label,
            description: route.description,
            path,
            ...(hasPricing(page.blocks) ? { offers: socialOffers(path) } : {}),
            ...(offer && offer.priceText ? { offers: aiVideoOffers(path) } : {}),
            serviceType: svc.title,
            areaServed: [
              { '@type': 'City', name: loc.city },
              ...loc.areas.map((name) => ({ '@type': 'Place', name: `${name}, ${loc.city}` })),
            ],
          }),
          faqSchema(faqs),
          ...videoObjectSchema(offerVideoIds(offer)),
        ]}
      />
      <PageBanner crumbs={crumbs} title={h1Main} highlight={h1Place} subtitle={page.banner} chips={loc.areas.slice(0, 5)} {...aiBanner} offer={offer} />

      <section className="loc-section content-section">
        <div className="container">
          {offer && <OfferTop offer={offer} />}
          <div className="loc-intro">
            <div>
              <span className="section-tag">{page.label}</span>
              <h2 className="section-title content-h2">{page.intro.h2}</h2>
              {page.intro.paras.map((p) => <p className="loc-text" key={p.slice(0, 30)}><Inline text={p} /></p>)}
              {aiVideo
                ? <CtaButtons label={AI_VIDEO_CTA} auditTo={aiTo} message={offer.message} />
                : <CtaButtons message={offer ? offer.message : `Hi Orizova Digital, I'm looking for ${svc.title.toLowerCase()} in ${loc.city}. Can we discuss?`} />}
            </div>
            <aside className="loc-card">
              <h3>Areas we serve in {loc.city}</h3>
              <ul className="loc-areas">
                {loc.areas.map((a) => (
                  <li key={a}><FiMapPin size={14} aria-hidden="true" /> {a}</li>
                ))}
              </ul>
              <p className="loc-text loc-text--note">
                Part of our <Link to={`/services/${svc.slug}`} className="content-link">{svc.title.split(' ').map((w) => (/^\(?(?:[A-Z]{2,}|Meta|Facebook|Instagram|Google)\)?$/.test(w) ? w : w.toLowerCase())).join(' ')} services</Link>.
              </p>
            </aside>
          </div>
          <QuickAnswer answers={sectionAnswers} path={path} />
          {aiVideo ? <AiVideoCtaBox to={aiTo} cta="city_ai_video_box" message={offer.message} /> : <AuditCtaBox cta="city_audit_box" message={offer ? offer.message : undefined} />}

          <Blocks blocks={page.blocks} offer={offer} />

          {SPECIALIST_CITIES.includes(city) && <FocusIndustries city={loc.city} />}

          {aiVideo && (
            <LinkChips
              h2={`AI video ads for ${loc.city} businesses`}
              links={[
                { to: '/services/ai-ugc-ads', label: 'AI UGC ads in Hindi & English' },
                { to: '/ai-video-samples', label: 'Watch our AI video samples' },
                { to: '/services/ai-video-ads-real-estate', label: 'AI video ads for real estate' },
                { to: '/services/ai-avatar-videos', label: 'AI avatar videos' },
              ]}
            />
          )}

          {aiVideo && <AiVideoForm source={`city_ai_video_form_${loc.slug}`} title={`Get a free AI video idea & quote — ${loc.city}`} />}

          <RelatedGuides path={path} />

          <LinkChips
            h2={`More for ${loc.city} businesses`}
            links={[
              { to: `/locations/${loc.slug}`, label: `Digital marketing agency in ${loc.city}` },
              ...otherServiceSameCity.map((c) => ({ to: `/locations/${c.city}/${c.service}`, label: c.label })),
            ]}
          />
          <LinkChips
            h2="Other cities"
            links={sameServiceOtherCities.map((c) => ({ to: `/locations/${c.city}/${c.service}`, label: c.label }))}
          />
        </div>
      </section>

      <CtaBand
        title={`${page.label} — let's talk`}
        subtitle="Message us on WhatsApp or send your requirement — we'll reply with a clear plan and fixed quote."
        {...(aiVideo ? { buttonText: AI_VIDEO_CTA, to: aiTo } : {})}
      />
    </PageTransition>
  );
};

export default CityServicePage;
