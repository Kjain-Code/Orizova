import React from 'react';
import QuickAnswer from '../../components/content/QuickAnswer';
import sectionAnswers from '../../data/industries/answers';
import { FiCheckCircle } from 'react-icons/fi';
import PageBanner, { splitHeading } from '../../components/common/PageBanner';
import PageTransition from '../../components/layout/PageTransition';
import CtaBand from '../../components/common/CtaBand';
import AuditForm from '../../components/common/AuditForm';
import Seo from '../../components/seo/Seo';
import { readRouteMeta } from '../../data/site/routeMeta';
import {
  Blocks, CtaButtons, RelatedGuides, Inline, LinkChips, collectFaqs, faqSchema, serviceSchema, videoObjectSchema,
} from '../../components/content/ContentBlocks';
import industries from '../../data/industries/industries';
import { Link, useParams } from 'react-router-dom';
import { citiesIndex as locations, focusIndustries } from '../../data/site/navIndex';
import { waLink } from '../../data/site/contact';
import OfferTop from '../../components/content/OfferBlocks';
import { offerFor, offerVideoIds } from '../../data/site/offers';
import NotFound from '../core/NotFound';

// Hero chips are decorative: keep them short so they don't overlap.
const shortChip = (t) => {
  const base = t.split(/[(—&]/)[0].trim();
  return base.length > 24 ? base.split(' ').slice(0, 2).join(' ') : base;
};

// Focus (Noida / Delhi NCR) industry pages: the cities named in schema and
// linked in the side card.
const NCR_SLUGS = ['noida', 'greater-noida', 'delhi', 'ghaziabad', 'indirapuram', 'gurugram', 'faridabad'];
const NCR_AREAS = ['Noida', 'Greater Noida', 'Delhi', 'Ghaziabad', 'Gurugram', 'Faridabad'];

const IndustryPage = () => {
  const { slug } = useParams();
  const ind = industries.find((i) => i.slug === slug);
  if (!ind) return <NotFound />;

  const path = `/industries/${ind.slug}`;
  const route = readRouteMeta(path) || {};
  const focus = !!ind.focus;
  // Focus pages and a few upgraded pan-India pages carry the audit form.
  const withAudit = focus || !!ind.auditForm;
  const [h1Main, h1Place] = splitHeading(route.h1 || ind.name, / (?=for [A-Z]|in [A-Z]|— )/);
  const faqs = collectFaqs(ind.blocks);
  const crumbs = [{ name: 'Industries', path: '/industries' }, { name: ind.name, path }];
  const serviceCards = ind.blocks.find((b) => b.type === 'cards' && b.role === 'services') || ind.blocks.find((b) => b.type === 'cards');
  const offer = offerFor(path);
  const waHref = waLink(ind.waMessage || `Hi Orizova Digital, I run a business in ${ind.name}. I'd like a plan for my website and marketing.`);
  const auditTo = withAudit ? `${path}#audit` : '/contact#audit';
  const sideCities = focus ? locations.filter((l) => NCR_SLUGS.includes(l.slug)) : locations.slice(0, 9);

  return (
    <PageTransition>
      <Seo speakable
        path={path}
        breadcrumbs={crumbs}
        schema={[
          serviceSchema({
            name: route.h1 || ind.name,
            description: route.description,
            path,
            serviceType: ind.serviceType || `Digital marketing for ${ind.name}`,
            areaServed: focus
              ? [...NCR_AREAS.map((name) => ({ '@type': 'City', name })), { '@type': 'Place', name: 'Delhi NCR' }, { '@type': 'Country', name: 'India' }]
              : { '@type': 'Country', name: 'India' },
          }),
          ...(faqs.length ? [faqSchema(faqs)] : []),
          ...videoObjectSchema(offerVideoIds(offer)),
        ]}
      />
      <PageBanner
        crumbs={crumbs} title={h1Main} highlight={h1Place} subtitle={ind.banner}
        chips={(serviceCards ? serviceCards.items : []).map((it) => shortChip(it.title)).slice(0, 5)}
        auditTo={auditTo} waHref={waHref} offer={offer}
      />

      <section className="loc-section content-section">
        <div className="container">
          {offer && <OfferTop offer={offer} />}
          <div className="loc-intro">
            <div>
              <span className="section-tag">{ind.name}</span>
              <h2 className="section-title content-h2">{ind.intro.h2}</h2>
              {ind.intro.paras.map((p) => <p className="loc-text" key={p.slice(0, 30)}><Inline text={p} /></p>)}
              <CtaButtons auditTo={auditTo} message={(offer && offer.message) || ind.waMessage || `Hi Orizova Digital, I run a business in ${ind.name}. I'd like a plan for my website and marketing.`} />
            </div>
            <aside className="loc-card">
              <h3>We help with</h3>
              <ul className="loc-areas">
                {(serviceCards ? serviceCards.items : []).map((it) => (
                  <li key={it.title}><FiCheckCircle size={14} aria-hidden="true" /> {it.title}</li>
                ))}
              </ul>
              <h3 className="mt-24">{focus ? 'Across Delhi NCR' : 'Working across India'}</h3>
              <ul className="loc-areas">
                {sideCities.map((l) => <li key={l.slug}><Link to={`/locations/${l.slug}`}>{l.city}</Link></li>)}
                <li><Link to="/locations">+ {locations.length - sideCities.length} more cities</Link></li>
              </ul>
            </aside>
          </div>
          <QuickAnswer answers={sectionAnswers} path={path} />

          <Blocks blocks={ind.blocks} offer={offer} />

          <RelatedGuides path={path} />

          {withAudit && (
            <AuditForm
              industry={ind.auditIndustry}
              source={`industry_audit_${ind.slug}`}
              title={ind.auditTitle || 'Get your Free Website & Google Visibility Audit'}
              intro={ind.auditIntro}
            />
          )}

          <LinkChips
            h2={focus ? 'Other industries we focus on' : 'Other industries we work with'}
            links={(focus
              ? focusIndustries.filter((f) => f.slug !== ind.slug).map((f) => ({ to: `/industries/${f.slug}`, label: f.label }))
              : industries.filter((i) => i.slug !== ind.slug).map((i) => ({ to: `/industries/${i.slug}`, label: i.name })))}
          />
        </div>
      </section>

      <CtaBand
        title={ind.ctaTitle || `${ind.name}: let's grow your business online`}
        subtitle={ind.ctaSubtitle || 'Tell us about your practice or business — we’ll send you a free audit with the first fixes.'}
        to={auditTo}
      />
    </PageTransition>
  );
};

export default IndustryPage;
