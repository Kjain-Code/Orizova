import React from 'react';
import { Link } from 'react-router-dom';
import { FiCheckCircle } from 'react-icons/fi';
import '../../components/whatsapp/styles';
import PageBanner, { splitHeading } from '../../components/common/PageBanner';
import PageTransition from '../../components/layout/PageTransition';
import CtaBand from '../../components/common/CtaBand';
import Seo from '../../components/seo/Seo';
import QuickAnswer from '../../components/content/QuickAnswer';
import {
  Blocks, CtaButtons, Inline, LinkChips, RelatedGuides, collectFaqs, faqSchema, serviceSchema,
} from '../../components/content/ContentBlocks';
import HeroPhone, { HeroShapes } from '../../components/whatsapp/HeroPhone';
import Near from '../../components/whatsapp/Near';
import StickyCta from '../../components/whatsapp/StickyCta';
import WhatsAppQuoteForm from '../../components/whatsapp/WhatsAppQuoteForm';
import sectionAnswers from '../../data/services/answers';
import { allServices } from '../../data/services/services';
import whatsappPages from '../../data/services/whatsappPages';
import { waLink } from '../../data/site/contact';
import { industryMeta } from '../../data/site/industriesIndex';
import { readRouteMeta } from '../../data/site/routeMeta';
import { serviceIndustries } from '../../data/site/serviceIndustries';
import { WA_API_CTA, WA_API_FORM_ID, WA_SHOP_PATH, waApiMessage } from '../../data/site/whatsappApi';

/* The two WhatsApp API service pages. Copy: data/services/whatsappPages.js and
   whatsappVisuals.js. Lower visuals load near the viewport (Near.jsx). */

// Block type → component name in components/whatsapp/sections.js
const VISUALS = {
  dashboard: 'Dashboard', chat: 'PinnedChat', beforeafter: 'BeforeAfter', stats: 'StatsBand', journey: 'Journey',
  stack: 'StackSteps', flow: 'FlowBuilder', calculator: 'Calculator', cost: 'CostChart', plans: 'Plans',
};
export const visualBlocks = (path) => Object.fromEntries(Object.entries(VISUALS).map(([type, name]) => [
  type, (data) => <Near id={`${path}:${type}`} name={name} data={data} />,
]));
const EXTRA = Object.fromEntries(Object.keys(whatsappPages).map((slug) => [slug, visualBlocks(`/services/${slug}`)]));

const WhatsAppServicePage = ({ slug }) => {
  const service = allServices.find((s) => s.slug === slug);
  const page = whatsappPages[slug];
  const path = `/services/${slug}`;
  const to = `${path}#${WA_API_FORM_ID}`;
  const message = waApiMessage(path);
  const route = readRouteMeta(path) || {};
  const [main, tail] = splitHeading(route.h1 || service.title, / (?=in India|for Shopify)/);
  const crumbs = [{ name: 'Services', path: '/services' }, { name: service.title, path }];
  const family = service.parent || slug;
  const others = [
    ...allServices.filter((s) => s.slug !== slug && (s.slug === family || s.parent === family)),
    ...allServices.filter((s) => s.slug !== slug && s.group === service.group && s.slug !== family && s.parent !== family),
  ];

  return (
    <PageTransition>
      <Seo
        speakable
        path={path}
        breadcrumbs={crumbs}
        schema={[
          serviceSchema({
            name: route.h1 || service.title,
            description: route.description || service.fullDesc,
            path,
            serviceType: service.title,
            viaPartner: true,
            areaServed: { '@type': 'Country', name: 'India' },
          }),
          faqSchema(collectFaqs(page.blocks)),
        ]}
      />
      <PageBanner crumbs={crumbs} title={main} highlight={tail} subtitle={page.banner} points={page.points} variant={tail === 'in India' ? 'wa pb--short' : 'wa'} visual={<HeroPhone chat={page.hero} />} backdrop={<HeroShapes />} ctaLabel={WA_API_CTA} auditTo={to} waHref={waLink(message)} />

      <section className="loc-section content-section wa-page">
        <div className="container">
          <div className="loc-intro">
            <div>
              <span className="section-tag">{service.title}</span>
              <h2 className="section-title content-h2">{page.intro.h2}</h2>
              {page.intro.paras.map((p) => <p className="loc-text" key={p.slice(0, 30)}><Inline text={p} /></p>)}
              <CtaButtons label={WA_API_CTA} auditTo={to} message={message} />
            </div>
            <aside className="loc-card">
              <h3>What&apos;s included</h3>
              <ul className="loc-areas">
                {service.subServices.map((item) => <li key={item}><FiCheckCircle size={14} aria-hidden="true" /> {item}</li>)}
              </ul>
              <p className="wv-label">Working with brands across India. <Link className="content-link" to="/industries/ecommerce-d2c">Marketing for D2C brands</Link></p>
            </aside>
          </div>
          <QuickAnswer answers={sectionAnswers} path={path} />

          <Blocks blocks={page.blocks} extra={EXTRA[slug]} />

          <WhatsAppQuoteForm source={`wa_quote_${slug}`} store={path === WA_SHOP_PATH} />

          <RelatedGuides path={path} />
          <LinkChips
            h2={`${service.title} for your industry`}
            links={serviceIndustries[slug].filter((i) => industryMeta[i]).map((i) => ({ to: `/industries/${i}`, label: industryMeta[i].name }))}
          />
          <LinkChips h2="Related services" links={others.map((s) => ({ to: `/services/${s.slug}`, label: s.title }))} />
        </div>
      </section>

      <CtaBand title="Tell us how you sell today" subtitle="We suggest where to start and send a custom quote in writing." buttonText={WA_API_CTA} to={to} />
      <StickyCta to={to} waHref={waLink(message)} text="WhatsApp API for your store" />
    </PageTransition>
  );
};

export default WhatsAppServicePage;
