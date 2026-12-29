import React from 'react';
import { Link } from 'react-router-dom';
import '../../components/whatsapp/styles';
import PageBanner, { splitHeading } from '../../components/common/PageBanner';
import PageTransition from '../../components/layout/PageTransition';
import Seo from '../../components/seo/Seo';
import { readRouteMeta } from '../../data/site/routeMeta';
import { Blocks, collectFaqs, faqSchema } from '../../components/content/ContentBlocks';
import HeroPhone, { HeroShapes } from '../../components/whatsapp/HeroPhone';
import Near from '../../components/whatsapp/Near';
import StickyCta from '../../components/whatsapp/StickyCta';
import WhatsAppQuoteForm from '../../components/whatsapp/WhatsAppQuoteForm';
import { WA_API_CTA, WA_API_FORM_ID, WA_LP_PATH } from '../../data/site/whatsappApi';
import whatsappPages from '../../data/services/whatsappPages';
import visuals from '../../data/services/whatsappVisuals';
import logo from '../../assets/logo-small.webp';

/* /lp/whatsapp-api: for paid ads only. Shorter than the service pages, without
   the site menu, noindex (seo.json). Every button leads to the same form. */
const api = whatsappPages['whatsapp-business-api'];
const shop = whatsappPages['whatsapp-shopify-automation'];
const byTag = (page, tag) => page.blocks.find((b) => b.tag === tag);
const plain = (text) => text.replace(/ Read \[[^\]]+\]\([^)]+\)\./g, '');
const features = byTag(shop, 'What you get');
const blocks = [
  { ...features, items: features.items.map(({ to, cta, ...item }) => ({ ...item, desc: plain(item.desc) })) },
  { ...byTag(api, 'Checklist'), paras: ['Five things. If one is missing, tell us and we will explain how to arrange it.'] },
  { type: 'faq', h2: 'Common questions', ask: false, faqs: api.blocks.find((b) => b.type === 'faq').faqs.slice(1, 7) },
];

const WhatsAppAdsPage = () => {
  const route = readRouteMeta(WA_LP_PATH) || {};
  const [main, tail] = splitHeading(route.h1 || 'WhatsApp Business API', / (?=on WhatsApp)/);
  const to = `${WA_LP_PATH}#${WA_API_FORM_ID}`;
  return (
    <PageTransition>
      <Seo path={WA_LP_PATH} noindex selfCanonical schema={[faqSchema(collectFaqs(blocks))]} />
      <div className="lp-page">
        <div className="lp-bar">
          <div className="container">
            <img src={logo} alt="Orizova Digital" width="68" height="50" />
            <Link to={to} className="lp-cta" data-cta="lp_header">{WA_API_CTA}</Link>
          </div>
        </div>
        <PageBanner title={main} highlight={tail} subtitle={shop.banner} points={shop.points} variant="wa pb--short" visual={<HeroPhone chat={shop.hero} />} backdrop={<HeroShapes />} ctaLabel={WA_API_CTA} auditTo={to} waHref={null} />
        <section className="loc-section content-section wa-page">
          <div className="container">
            <WhatsAppQuoteForm source="wa_quote_lp" store />
            <Near id="lp:beforeafter" name="BeforeAfter" data={visuals.shop.beforeAfter} />
            <Blocks blocks={blocks} />
          </div>
        </section>
        <footer className="lp-foot">
          <div className="container">
            © {new Date().getFullYear()} Orizova Digital, Delhi NCR, India.
            <Link to="/privacy-policy">Privacy policy</Link>
            <Link to="/terms">Terms</Link>
          </div>
        </footer>
        <StickyCta to={to} text="WhatsApp automation for your store" />
      </div>
    </PageTransition>
  );
};

export default WhatsAppAdsPage;
