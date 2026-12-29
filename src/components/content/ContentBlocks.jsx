import React from 'react';
import { Link } from 'react-router-dom';
import {
  FiArrowRight, FiArrowUpRight, FiCheck, FiPhone, FiChevronRight, FiPlus,
  FiLayers, FiTarget, FiTrendingUp, FiZap, FiCompass, FiStar, FiShield, FiUsers,
} from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import CONTACT, { whatsappLink, waLink } from '../../data/site/contact';
import projects from '../../data/work/projects';
import { SITE_URL } from '../seo/Seo';
import { guidesFor } from '../../data/site/guideIndex';
import { factRows } from '../../data/site/facts';
import { EmailText } from '../common/EmailLink';
import creativeWork from '../../data/work/creativeWork';
import { VideoGrid } from '../sections/CreativeWorkSections';
import socialPlans from '../../data/services/socialPricing';
import '../../pages/locations/LocationPage.css';
import './ContentPage.css';
import Inline from './Inline';
import { OfferCta } from './OfferBlocks';
import { AI_VIDEO_PRICE_FROM, AI_VIDEO_PRICE_TEXT } from '../../data/site/aiVideo';

/* Shared building blocks for the content-heavy pages (services, cities,
   industries, blog, FAQ). They only reuse the site's existing classes and
   tokens (section-tag, section-title, loc-*, chip-link, btn-*) so every new
   page looks native. */

// Inline lives in its own tiny file so the home page can use it without
// pulling all of these blocks into the first download.
export { Inline };

export const Breadcrumbs = ({ items }) => (
  <nav className="crumbs" aria-label="Breadcrumb">
    <div className="container">
      <ol>
        <li><Link to="/">Home</Link></li>
        {items.map((c, idx) => (
          <li key={c.path}>
            <FiChevronRight aria-hidden="true" />
            {idx === items.length - 1 ? <span aria-current="page">{c.name}</span> : <Link to={c.path}>{c.name}</Link>}
          </li>
        ))}
      </ol>
    </div>
  </nav>
);

/** `message` pre-fills the WhatsApp chat (e.g. "Hi, I need SEO for my clinic
 *  in Lucknow") so every page starts the conversation with context. */
export const CtaButtons = ({ center = false, label = 'Get Free Audit', message, auditTo = '/contact#audit' }) => (
  <div className={`cta-buttons ${center ? 'is-center' : ''}`}>
    <Link to={auditTo} className="btn-primary" data-cta="cta_buttons_audit">
      {label} <FiArrowRight aria-hidden="true" />
    </Link>
    <a href={message ? waLink(message) : whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-outline" data-cta="cta_band">
      <FaWhatsapp aria-hidden="true" /> WhatsApp us
    </a>
    <a href={`tel:${CONTACT.phoneTel}`} className="cta-text-link" data-cta="cta_band">
      <FiPhone aria-hidden="true" /> Call {CONTACT.phoneDisplay}
    </a>
  </div>
);

const Paras = ({ paras = [] }) => paras.map((p) => <p className="loc-text" key={p.slice(0, 40)}><Inline text={p} /></p>);

const CARD_ICONS = [FiLayers, FiTarget, FiTrendingUp, FiZap, FiCompass, FiStar, FiShield, FiUsers];

/** Section eyebrow + heading used by every content block. */
export const SectionHead = ({ tag, h2, center = false }) => (
  <div className={`sh ${center ? 'sh--center' : ''}`}>
    {tag && <span className="sh-tag"><span className="sh-line" aria-hidden="true" />{tag}</span>}
    {h2 && <h2 className="sh-title">{h2}</h2>}
  </div>
);

/* ---------- article extras (blog posts) ---------- */

/** Numbered steps: [{ title, text }] */
const ArticleSteps = ({ steps }) => (
  <ol className="cb-asteps">
    {steps.map((s, i) => (
      <li key={s.title} className="cb-astep">
        <span className="cb-astep-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
        <div>
          <h3 className="cb-astep-title">{s.title}</h3>
          <p><Inline text={s.text} /></p>
        </div>
      </li>
    ))}
  </ol>
);

/** Comparison table: { caption, head: [..], rows: [[..], ..], note } */
const ArticleTable = ({ table }) => (
  <figure className={`cb-table${table.even ? ' cb-table--even' : ''}`}>
    {table.caption && <p className="cb-table-title" aria-hidden="true">{table.caption}</p>}
    <p className="cb-table-hint" aria-hidden="true">Swipe to see all columns →</p>
    <div className="cb-table-scroll" tabIndex={0} role="region" aria-label={table.caption || 'Comparison table'}>
      <table>
        {table.caption && <caption className="cb-table-caption">{table.caption}</caption>}
        <thead>
          <tr>{table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
        </thead>
        <tbody>
          {table.rows.map((r) => (
            <tr key={r[0]}>
              {r.map((c, i) => (i === 0
                ? <th key={`${r[0]}-${i}`} scope="row"><Inline text={c} /></th>
                : <td key={`${r[0]}-${i}`}><Inline text={c} /></td>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    {table.note && <figcaption><Inline text={table.note} /></figcaption>}
  </figure>
);

/** Callout box: { title, text, tone: 'tip' | 'warn' | 'example' } */
const TIP_ICONS = { tip: FiZap, warn: FiShield, example: FiCompass };
const ArticleTip = ({ tip }) => {
  const tone = tip.tone || 'tip';
  const Icon = TIP_ICONS[tone] || FiZap;
  return (
    <aside className={`cb-tip cb-tip--${tone}`}>
      <span className="cb-tip-ico" aria-hidden="true"><Icon /></span>
      <div>
        {tip.title && <p className="cb-tip-title">{tip.title}</p>}
        <p><Inline text={tip.text} /></p>
      </div>
    </aside>
  );
};

export const Prose = ({ tag, h2, paras, bullets, after, variant, steps, table, tip }) => {
  const hasBullets = bullets && bullets.length > 0;
  if (variant === 'article') {
    return (
      <div className="loc-block cb-article">
        {h2 && <h2 className="cb-article-h2">{h2}</h2>}
        <Paras paras={paras} />
        {steps && steps.length > 0 && <ArticleSteps steps={steps} />}
        {table && <ArticleTable table={table} />}
        {hasBullets && (
          <ul className="cb-article-list">
            {bullets.map((b) => <li key={b.slice(0, 40)}><Inline text={b} /></li>)}
          </ul>
        )}
        {tip && <ArticleTip tip={tip} />}
        {after && <Paras paras={after} />}
      </div>
    );
  }
  if (!hasBullets) {
    return (
      <div className="loc-block cb-prose">
        <SectionHead tag={tag} h2={h2} />
        <div className="cb-prose-body">
          <Paras paras={paras} />
          {table && <ArticleTable table={table} />}
          {tip && <ArticleTip tip={tip} />}
          {after && <Paras paras={after} />}
        </div>
      </div>
    );
  }
  return (
    <div className="loc-block cb-split">
      <div className="cb-split-left">
        <SectionHead tag={tag} h2={h2} />
        <Paras paras={paras} />
        {after && <Paras paras={after} />}
      </div>
      <ul className="cb-checks">
        {bullets.map((b) => (
          <li key={b.slice(0, 40)} className="spot">
            <span className="cb-check" aria-hidden="true"><FiCheck /></span>
            <span><Inline text={b} /></span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export const Cards = ({ tag, h2, intro, items }) => (
  <div className="loc-block">
    <SectionHead tag={tag} h2={h2} />
    {intro && <p className="loc-text cb-intro"><Inline text={intro} /></p>}
    <div className="cb-cards">
      {items.map((it, i) => {
        const Icon = CARD_ICONS[i % CARD_ICONS.length];
        const inner = (
          <>
            <span className="cb-card-top">
              <span className="cb-card-icon" aria-hidden="true"><Icon /></span>
              <span className="cb-card-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            </span>
            <h3>{it.title}</h3>
            <p><Inline text={it.desc} /></p>
            {it.to && <span className="cb-card-link">{it.cta || 'Explore'} <FiArrowUpRight aria-hidden="true" /></span>}
          </>
        );
        return it.to ? (
          <Link key={it.title} to={it.to} className="cb-card spot">{inner}</Link>
        ) : (
          <div key={it.title} className="cb-card spot">{inner}</div>
        );
      })}
    </div>
  </div>
);

/* Social media management price plans (data/services/socialPricing.js).
   Usage in page data: { type: 'pricing', tag, h2, intro, note, compact }
   compact: true shows only the name and the reels/posts/stories counts
   (used on city pages, so 22 city pages don't repeat the full plan lists —
   the full lists live on /services/social-media-marketing#pricing). */
export const Pricing = ({ tag = 'Pricing', h2 = 'Social media management plans', intro, note, context = 'social media management', compact = false }) => (
  <div className="loc-block" id="pricing">
    <SectionHead tag={tag} h2={h2} />
    {intro && <p className="loc-text cb-intro"><Inline text={intro} /></p>}
    <div className="cb-plans">
      {socialPlans.map((plan) => (
        <div key={plan.id} className={`cb-plan${plan.popular ? ' cb-plan--popular' : ''}`}>
          <p className="cb-plan-tier">{plan.tier}</p>
          <h3 className="cb-plan-name">{plan.name}</h3>
          {compact ? (
            <p className="cb-plan-for">{plan.items.slice(0, 3).join(' · ')}</p>
          ) : (
            <>
              <p className="cb-plan-for">{plan.bestFor}</p>
              <ul>
                {plan.items.map((it) => <li key={it}><FiCheck aria-hidden="true" /> {it}</li>)}
              </ul>
            </>
          )}
          {!compact && plan.platforms && <p className="cb-plan-platforms">{plan.platforms}</p>}
          <a
            href={waLink(`Hi Orizova Digital, I'm interested in the ${plan.name} plan for ${context}. Can we discuss?`)}
            target="_blank" rel="noopener noreferrer"
            className={`cb-plan-btn${plan.popular ? ' is-primary' : ''}`}
            data-cta="pricing_plan"
          >
            <FaWhatsapp aria-hidden="true" /> Choose {plan.name}
          </a>
        </div>
      ))}
    </div>
    {compact && <p className="cb-plan-note"><Inline text="[See everything included in each plan](/services/social-media-marketing#pricing). Paid ads are separate; the ad budget is paid to Meta directly." /></p>}
    {!compact && <p className="cb-plan-note">
      {note || 'Ask us for a fixed monthly quote. Paid ads (Meta Ads) are a separate service, and the ad budget is paid to Meta directly. Need LinkedIn, extra reels or an on-location shoot? Ask for a custom quote.'}
    </p>}
  </div>
);

export const Process = ({ tag = 'Our process', h2 = 'How we work', steps }) => (
  <div className="loc-block cb-band">
    <SectionHead tag={tag} h2={h2} />
    <ol className="cb-timeline" style={{ '--steps': steps.length }}>
      {steps.map((s, i) => (
        <li key={s.title} className="cb-step spot">
          <span className="cb-step-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
          <h3>{s.title}</h3>
          <p><Inline text={s.desc} /></p>
        </li>
      ))}
    </ol>
  </div>
);

const FaqItem = ({ q, a, defaultOpen }) => {
  const [open, setOpen] = React.useState(defaultOpen);
  const id = React.useId();
  return (
    <div className={`cb-faq ${open ? 'is-open' : ''}`}>
      <h3 className="cb-faq-q">
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          <span>{q}</span>
          <span className="cb-faq-icon" aria-hidden="true"><FiPlus /></span>
        </button>
      </h3>
      <div className="cb-faq-a" id={id} role="region">
        <div><p><Inline text={a} /></p></div>
      </div>
    </div>
  );
};

export const Faqs = ({ h2 = 'Frequently asked questions', faqs, tag = 'FAQs', message, ask = true }) => (
  <div className="loc-block cb-faqs">
    <div className="cb-faqs-left">
      <SectionHead tag={tag} h2={h2} />
      {ask && <p className="loc-text">Can&apos;t find your answer? Ask us directly — we usually reply quickly on WhatsApp.</p>}
      {ask && <a href={message ? waLink(message) : whatsappLink} target="_blank" rel="noopener noreferrer" className="cb-faq-cta" data-cta="faq">
        <FaWhatsapp aria-hidden="true" /> Ask on WhatsApp
      </a>}
    </div>
    <div className="cb-faqs-list">
      {faqs.map(([q, a], i) => <FaqItem key={q} q={q} a={a} defaultOpen={i === 0} />)}
    </div>
  </div>
);

export const LinkChips = ({ h2, links }) => (
  <div className="loc-block cb-chips-block">
    {h2 && <h2 className="cb-chips-title">{h2}</h2>}
    <div className="cb-chips">
      {links.map((l) => (
        <Link key={l.to} to={l.to} className="cb-chip">
          {l.label} <FiArrowUpRight aria-hidden="true" />
        </Link>
      ))}
    </div>
  </div>
);

/** Contextual links to the blog guides that support the current page. */
export const RelatedGuides = ({ path, h2 = 'Helpful guides' }) => {
  const guides = guidesFor(path);
  if (!guides.length) return null;
  return <LinkChips h2={h2} links={guides.map((g) => ({ to: `/blog/${g.slug}`, label: g.label }))} />;
};

export const RealWork = ({ h2 = 'Websites we have built' }) => (
  <div className="loc-block">
    <SectionHead tag="Real work" h2={h2} />
    <div className="cb-work">
      {projects.map((p) => (
        <Link key={p.id} to={`/portfolio/${p.slug}`} className="cb-work-card spot">
          <span className="cb-work-img">
            <img src={p.image} alt={`${p.title} website by Orizova Digital`} width="800" height="338" loading="lazy" decoding="async" />
          </span>
          <span className="cb-work-body">
            <span className="cb-work-tag">{p.industry}</span>
            <strong>{p.title}</strong>
            <span className="cb-work-desc">{p.desc}</span>
            <span className="cb-card-link">View project <FiArrowUpRight aria-hidden="true" /></span>
          </span>
        </Link>
      ))}
    </div>
  </div>
);

/** Renders an array of block objects (see data/services, data/locations, data/industries). */
/** AI video samples from data/work/creativeWork.js (category "AI Videos").
 *  `kind` narrows to one type (ugc | product | avatar | reel | explainer);
 *  if there are none of that kind yet, all AI videos are shown; if there are
 *  no AI videos at all, visitors are invited to ask for samples on WhatsApp. */
export const VideoSamples = ({ tag = 'Our AI videos', h2 = 'AI videos we have made', intro, kind, ids, all = false }) => {
  // `all`: any real video (reels, brand films, AI) — used by social media pages.
  // `ids`: show exactly these creativeWork entries, in this order.
  const ai = all ? creativeWork.filter((v) => v.video) : creativeWork.filter((v) => v.category === 'AI Videos');
  const picked = ids ? ids.map((id) => creativeWork.find((v) => v.id === id)).filter(Boolean) : null;
  const ofKind = picked || (kind ? ai.filter((v) => v.kind === kind) : ai);
  // Up to 12 videos per section (all 11 AI videos fit on the AI video and city pages).
  const list = (ofKind.length ? ofKind : ai).slice(0, 12);
  return (
    <div className="loc-block">
      <SectionHead tag={tag} h2={h2} />
      {intro && <p className="loc-text"><Inline text={intro} /></p>}
      {list.length > 0 ? (
        <>
          <VideoGrid items={list} />
          <p className="vs-more"><Link to="/creative-work" className="loc-inline-link">See all our video work <FiArrowRight aria-hidden="true" /></Link></p>
        </>
      ) : (
        <div className="vs-empty">
          <FaWhatsapp className="vs-empty-ico" aria-hidden="true" />
          <div>
            <p className="vs-empty-title">Want to see samples for your kind of product?</p>
            <p>Message us on WhatsApp with your product or category — we&apos;ll share AI videos close to what you need.</p>
          </div>
          <a className="btn-primary" href={waLink('Hi Orizova Digital, please share AI video samples for my product / business.')} target="_blank" rel="noopener noreferrer" data-cta="video_samples">Get samples on WhatsApp</a>
        </div>
      )}
    </div>
  );
};

/* ---------- industry landing-page blocks ---------- */

/** Sample campaign ideas. Always labelled as examples, never as results.
 *  { type: 'examples', tag, h2, intro, groups: [{ title, items: [..] }] } */
export const Examples = ({ tag = 'Examples', h2, intro, groups }) => (
  <div className="loc-block">
    <SectionHead tag={tag} h2={h2} />
    <p className="ex-note"><FiCompass aria-hidden="true" /> These are example ideas to show how we think — not results from past clients.</p>
    {intro && <p className="loc-text cb-intro"><Inline text={intro} /></p>}
    <div className="ex-grid">
      {groups.map((g) => (
        <div key={g.title} className="ex-card spot">
          <h3>{g.title}</h3>
          <ul>
            {g.items.map((it) => <li key={it.slice(0, 40)}><FiCheck aria-hidden="true" /> <span><Inline text={it} /></span></li>)}
          </ul>
        </div>
      ))}
    </div>
  </div>
);

/** `offer` (data/site/offers.js) adds a WhatsApp + call row after the FAQs.
 *  `extra` maps more block types to components ({ calculator: … }) that only
 *  some pages need, so the other pages do not download them. */
export const Blocks = ({ blocks, offer, extra = {} }) =>
  blocks.map((b, i) => {
    const key = `${b.type}-${i}`;
    switch (b.type) {
      case 'prose': return <Prose key={key} {...b} />;
      case 'cards': return <Cards key={key} {...b} />;
      case 'pricing': return <Pricing key={key} {...b} />;
      case 'process': return <Process key={key} {...b} />;
      case 'faq': return offer ? (
        <React.Fragment key={key}>
          <Faqs {...b} message={offer.message} />
          <div className="loc-block"><OfferCta offer={offer} cta="offer_after_faq" title="Still have a question? Ask us now." /></div>
        </React.Fragment>
      ) : <Faqs key={key} {...b} />;
      case 'links': return <LinkChips key={key} {...b} />;
      case 'work': return <RealWork key={key} {...b} />;
      case 'videos': return <VideoSamples key={key} {...b} />;
      case 'examples': return <Examples key={key} {...b} />;
      case 'cta': return <div key={key} className="loc-block"><CtaButtons /></div>;
      default: {
        const Extra = extra[b.type];
        return Extra ? <Extra key={key} {...b} /> : null;
      }
    }
  });

/** Visible brand fact sheet ("At a glance") — mirrors data/site/facts.js. */
export const FactSheet = ({ h2 = 'Orizova Digital at a glance' }) => (
  <div className="loc-block">
    <SectionHead tag="Fact sheet" h2={h2} />
    <dl className="facts">
      {factRows.map(([k, v]) => (
        <div className="facts-row" key={k}>
          <dt>{k}</dt>
          <dd>{k === 'Email' ? <EmailText email={v} /> : v}</dd>
        </div>
      ))}
    </dl>
  </div>
);

/* ---------- schema helpers ---------- */
// Upload dates of older videos = when each was first published on this site
// (git history). Newer entries carry their own `uploadDate` in creativeWork.js.
const VIDEO_DATES = { 2: '2026-10-02', 5: '2026-10-02', 11: '2026-10-02', 12: '2026-11-21', 13: '2026-11-21', 14: '2026-12-02', 15: '2026-12-02', 18: '2026-12-08', 19: '2026-12-08', 20: '2026-12-08' };
/** Google asks for a time zone on schema dates; ours are Indian dates. */
export const isoDate = (d) => (/^\d{4}-\d{2}-\d{2}$/.test(d) ? `${d}T00:00:00+05:30` : d);
const absUrl = (u) => (/^https?:/.test(u) ? u : `${SITE_URL}${u && u.startsWith('/') ? '' : '/'}${u}`);

/** VideoObject schema for creativeWork entries (by id). */
export const videoObjectSchema = (ids) => [...new Set(ids)]
  .map((id) => creativeWork.find((v) => v.id === id))
  .filter((v) => v && v.video)
  .map((v) => ({
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: `${v.title} — ${v.client}`,
    description: v.description || (v.category === 'AI Videos' ? `${v.title}: an AI video ad made by Orizova Digital for ${v.client}.` : `${v.alt}, from the Orizova Digital portfolio.`),
    thumbnailUrl: [absUrl(v.poster)],
    contentUrl: absUrl(v.video),
    uploadDate: isoDate(v.uploadDate || VIDEO_DATES[v.id] || '2026-12-14'),
    ...(v.duration ? { duration: v.duration } : {}),
    publisher: { '@id': `${SITE_URL}/#organization` },
  }));

/** creativeWork ids shown by 'videos' blocks that list explicit `ids`. */
export const videoIdsInBlocks = (blocks = []) => blocks.flatMap((b) => (b.type === 'videos' && b.ids ? b.ids : []));


export const faqSchema = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(([q, a]) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, '') },
  })),
});

export const serviceSchema = ({ name, description, path, areaServed, serviceType, offers, viaPartner }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  description,
  serviceType: serviceType || name,
  // viaPartner: we arrange the service, a technology partner delivers it.
  [viaPartner ? 'broker' : 'provider']: { '@id': `${SITE_URL}/#organization` },
  areaServed,
  url: `${SITE_URL}${path}`,
  ...(offers ? { hasOfferCatalog: offers } : {}),
});

/** Starting price for AI video ads: the one Orizova price the owner publishes.
 *  Use only on pages that show the same price (offer.priceText). */
export const aiVideoOffers = (path) => ({
  '@type': 'OfferCatalog',
  name: 'AI video ads',
  itemListElement: [{
    '@type': 'Offer',
    name: 'AI video ad',
    description: `${AI_VIDEO_PRICE_TEXT}. The final price depends on versions, languages and editing.`,
    url: `${SITE_URL}${path}`,
    priceSpecification: { '@type': 'PriceSpecification', minPrice: AI_VIDEO_PRICE_FROM, priceCurrency: 'INR' },
  }],
});

/** Plan names and contents only: plan prices are never published (owner
 *  rule), on the page or in schema. */
export const socialOffers = (path) => ({
  '@type': 'OfferCatalog',
  name: 'Social media management plans',
  itemListElement: socialPlans.map((p) => ({
    '@type': 'Offer',
    name: `${p.name} — ${p.tier}`,
    description: p.items.join(', '),
    url: `${SITE_URL}${path}#pricing`,
  })),
});

export const hasPricing = (blocks) => blocks.some((b) => b.type === 'pricing');

export const collectFaqs = (blocks) => blocks.filter((b) => b.type === 'faq').flatMap((b) => b.faqs);
