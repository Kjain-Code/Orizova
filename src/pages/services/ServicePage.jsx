import React from 'react';
import QuickAnswer from '../../components/content/QuickAnswer';
import sectionAnswers from '../../data/services/answers';
import { Link, useParams } from 'react-router-dom';
import { FiCheckCircle } from 'react-icons/fi';
import PageBanner, { splitHeading } from '../../components/common/PageBanner';
import PageTransition from '../../components/layout/PageTransition';
import CtaBand from '../../components/common/CtaBand';
import Seo from '../../components/seo/Seo';
import { readRouteMeta } from '../../data/site/routeMeta';
import {
  Blocks, CtaButtons, RelatedGuides, Inline, LinkChips, collectFaqs, faqSchema, serviceSchema, socialOffers, aiVideoOffers, hasPricing, videoObjectSchema, videoIdsInBlocks,
} from '../../components/content/ContentBlocks';
import { allServices as services } from '../../data/services/services';
import servicePages from '../../data/services/servicePages';
import { cityServicesIndex as cityServices } from '../../data/site/cityServicesIndex';
import { citiesIndex as locations } from '../../data/site/navIndex';
import { serviceIndustries } from '../../data/site/serviceIndustries';
import { industryMeta } from '../../data/site/industriesIndex';
import OfferTop from '../../components/content/OfferBlocks';
import { offerFor, offerVideoIds } from '../../data/site/offers';
import NotFound from '../core/NotFound';
import AiVideoForm from '../../components/common/AiVideoForm';
import AiVideoCtaBox from '../../components/common/AiVideoCtaBox';
import { AI_VIDEO_SERVICES, AI_VIDEO_MESSAGE, AI_VIDEO_CTA, AI_VIDEO_FORM_ID } from '../../data/site/aiVideo';
import { waLink } from '../../data/site/contact';
import WhatsAppDemoForm from '../../components/common/WhatsAppDemoForm';
import ChatIllustration from '../../components/content/ChatIllustration';
import RecoveryCalculator from '../../components/content/RecoveryCalculator';
import { WA_API_SERVICES, WA_API_CTA, WA_API_FORM_ID, WA_SHOP_PATH, waApiMessage } from '../../data/site/whatsappApi';
import HeroPhone, { HeroShapes } from '../../components/whatsapp/HeroPhone';
import WaDashboard from '../../components/whatsapp/WaDashboard';

const EXTRA_BLOCKS = { dashboard: WaDashboard, chat: ChatIllustration, calculator: RecoveryCalculator };

const ServicePage = () => {
  const { slug } = useParams();
  const service = services.find((item) => item.slug === slug);
  const page = servicePages[slug];

  if (!service || !page) {
    return <NotFound />;
  }

  const path = `/services/${service.slug}`;
  // AI video pages offer a free AI video idea & quote instead of the website audit.
  const aiVideo = AI_VIDEO_SERVICES.includes(service.slug);
  const aiTo = `${path}#${AI_VIDEO_FORM_ID}`;
  // WhatsApp Business API pages offer a free demo.
  const waApi = WA_API_SERVICES.includes(service.slug);
  const waTo = `${path}#${WA_API_FORM_ID}`;
  const offer = offerFor(path);
  const message = offer ? offer.message : ((aiVideo && AI_VIDEO_MESSAGE) || waApiMessage(path));
  const route = readRouteMeta(path) || {};
  const [h1Main, h1Place] = splitHeading(route.h1 || service.title, / (?=in [A-Z]|— )/);
  const faqs = collectFaqs(page.blocks);
  // Related: a pillar lists its specialised pages first; a sub-service lists its
  // pillar and sibling pages first; then the rest of the group.
  const family = service.parent || service.slug;
  const others = [
    ...services.filter((s) => s.slug !== service.slug && (s.slug === family || s.parent === family)),
    ...services.filter((s) => s.slug !== service.slug && s.group === service.group && s.slug !== family && s.parent !== family),
  ];

  return (
    <PageTransition>
      <Seo speakable
        path={path}
        breadcrumbs={[{ name: 'Services', path: '/services' }, { name: service.title, path }]}
        schema={[
          serviceSchema({
            name: route.h1 || service.title,
            description: route.description || service.fullDesc,
            path,
            ...(hasPricing(page.blocks) ? { offers: socialOffers(path) } : {}),
            ...(offer && offer.priceText ? { offers: aiVideoOffers(path) } : {}),
            serviceType: service.title,
            viaPartner: waApi,
            areaServed: { '@type': 'Country', name: 'India' },
          }),
          ...(faqs.length ? [faqSchema(faqs)] : []),
          ...videoObjectSchema([...offerVideoIds(offer), ...videoIdsInBlocks(page.blocks)]),
        ]}
      />
      <PageBanner crumbs={[{ name: 'Services', path: '/services' }, { name: service.title, path }]} title={h1Main} highlight={h1Place} subtitle={page.banner} chips={service.subServices.map((x) => x.split(/[(/]/)[0].trim()).slice(0, 5)} {...(aiVideo ? { ctaLabel: AI_VIDEO_CTA, auditTo: aiTo, waHref: waLink(AI_VIDEO_MESSAGE) } : {})} {...(waApi ? { ctaLabel: WA_API_CTA, auditTo: waTo, waHref: waLink(message), variant: 'wa', visual: <HeroPhone chat={page.hero} />, backdrop: <HeroShapes /> } : {})} offer={offer} />

      <section className="loc-section content-section">
        <div className="container">
          {offer && <OfferTop offer={offer} />}
          <div className="loc-intro">
            <div>
              <span className="section-tag">{service.title}</span>
              <h2 className="section-title content-h2">{page.intro.h2}</h2>
              {page.intro.paras.map((p) => <p className="loc-text" key={p.slice(0, 30)}><Inline text={p} /></p>)}
              {aiVideo || waApi
                ? <CtaButtons label={waApi ? WA_API_CTA : AI_VIDEO_CTA} auditTo={waApi ? waTo : aiTo} message={message} />
                : <CtaButtons message={message || `Hi Orizova Digital, I'm interested in ${service.title}. Can we discuss my requirement?`} />}
            </div>
            <aside className="loc-card">
              <h3>What&apos;s included</h3>
              <ul className="loc-areas">
                {service.subServices.map((item) => (
                  <li key={item}><FiCheckCircle size={14} aria-hidden="true" /> {item}</li>
                ))}
              </ul>
              <h3 className="mt-24">Working across India</h3>
              <ul className="loc-areas">
                {locations.slice(0, 9).map((loc) => (
                  <li key={loc.slug}><Link to={`/locations/${loc.slug}`}>{loc.city}</Link></li>
                ))}
                <li><Link to="/locations">+ {locations.length - 9} more cities</Link></li>
              </ul>
            </aside>
          </div>
          <QuickAnswer answers={sectionAnswers} path={path} />
          {aiVideo && <AiVideoCtaBox to={aiTo} cta="service_ai_video_box" message={message} />}

          <Blocks blocks={page.blocks} offer={offer} extra={EXTRA_BLOCKS} />

          <RelatedGuides path={path} />

          {aiVideo && <AiVideoForm source={`service_ai_video_form_${service.slug}`} />}
          {waApi && <WhatsAppDemoForm source={`wa_demo_${service.slug}`} store={path === WA_SHOP_PATH} />}

          {!waApi && <LinkChips
            h2={`${service.title} in your city`}
            links={
              cityServices.some((c) => c.service === slug)
                ? cityServices.filter((c) => c.service === slug).map((c) => ({ to: `/locations/${c.city}/${c.service}`, label: c.label }))
                : locations.map((loc) => ({ to: `/locations/${loc.slug}`, label: `Digital agency in ${loc.city}` }))
            }
          />}
          {(serviceIndustries[slug] || []).length > 0 && (
            <LinkChips
              h2={`${service.title} for your industry`}
              links={serviceIndustries[slug].filter((i) => industryMeta[i]).map((i) => ({ to: `/industries/${i}`, label: industryMeta[i].name }))}
            />
          )}
          {others.length > 0 && (
            <LinkChips h2="Related services" links={others.map((s) => ({ to: `/services/${s.slug}`, label: s.title }))} />
          )}
        </div>
      </section>

      <CtaBand
        title={`Talk to us about ${service.title}`}
        subtitle="Share your goal on WhatsApp or the contact form — we'll reply with a clear plan and a fixed quote."
        {...(aiVideo ? { buttonText: AI_VIDEO_CTA, to: aiTo } : {})}
        {...(waApi ? { title: 'See it working for your business', subtitle: 'Book a free demo and get a custom quote in writing.', buttonText: WA_API_CTA, to: waTo } : {})}
      />
    </PageTransition>
  );
};

export default ServicePage;
