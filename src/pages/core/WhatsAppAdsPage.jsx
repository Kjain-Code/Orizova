import React from 'react';
import { Link } from 'react-router-dom';
import { FiPhone } from 'react-icons/fi';
import PageBanner, { splitHeading } from '../../components/common/PageBanner';
import PageTransition from '../../components/layout/PageTransition';
import Seo from '../../components/seo/Seo';
import { readRouteMeta } from '../../data/site/routeMeta';
import { Blocks } from '../../components/content/ContentBlocks';
import WhatsAppDemoForm from '../../components/common/WhatsAppDemoForm';
import HeroPhone, { HeroShapes } from '../../components/whatsapp/HeroPhone';
import CONTACT, { waLink } from '../../data/site/contact';
import { WA_API_CTA, WA_API_FORM_ID, WA_API_PATH, WA_LP_PATH, waApiMessage } from '../../data/site/whatsappApi';
import whatsappPages from '../../data/services/whatsappPages';
import logo from '../../assets/logo-small.webp';

/* /lp/whatsapp-api: for paid ads only. Same offer as the WhatsApp Business API
   page, but shorter, without the site menu, and noindex (seo.json). */
const page = whatsappPages['whatsapp-business-api'];
const byTag = (tag) => page.blocks.find((b) => b.tag === tag);
const { intro: _skip, ...features } = byTag('What we set up');
const faq = page.blocks.find((b) => b.type === 'faq');
const blocks = [
  { ...features, items: features.items.map(({ to, cta, ...item }) => item) },
  byTag('Checklist'),
  byTag('Pricing'),
  { ...faq, faqs: faq.faqs.slice(1, 6) },
];

const WhatsAppAdsPage = () => {
  const route = readRouteMeta(WA_LP_PATH) || {};
  const [main, tail] = splitHeading(route.h1 || 'WhatsApp Business API', / (?=on One )/);
  const message = waApiMessage(WA_LP_PATH);
  return (
    <PageTransition>
      <Seo path={WA_LP_PATH} noindex breadcrumbs={[]} />
      <div className="lp-page">
        <div className="lp-bar">
          <div className="container">
            <img src={logo} alt="Orizova Digital" width="68" height="50" />
            <a href={`tel:${CONTACT.phoneTel}`} className="lp-call" data-cta="lp_header"><FiPhone aria-hidden="true" /> {CONTACT.phoneDisplay}</a>
          </div>
        </div>
        <PageBanner title={main} highlight={tail} subtitle={page.banner} variant="wa" visual={<HeroPhone chat={page.hero} />} backdrop={<HeroShapes />} ctaLabel={WA_API_CTA} auditTo={`${WA_LP_PATH}#${WA_API_FORM_ID}`} waHref={waLink(message)} />
        <section className="loc-section content-section">
          <div className="container">
            <WhatsAppDemoForm source="wa_demo_lp" />
            <Blocks blocks={blocks} />
          </div>
        </section>
        <footer className="lp-foot">
          <div className="container">
            © {new Date().getFullYear()} Orizova Digital, Delhi NCR, India.
            <Link to="/privacy-policy">Privacy policy</Link>
            <Link to="/terms">Terms</Link>
            <Link to={WA_API_PATH}>Full service details</Link>
          </div>
        </footer>
      </div>
    </PageTransition>
  );
};

export default WhatsAppAdsPage;
