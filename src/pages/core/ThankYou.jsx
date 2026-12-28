import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiCheckCircle, FiArrowRight } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import Seo from '../../components/seo/Seo';
import PageTransition from '../../components/layout/PageTransition';
import CONTACT, { whatsappLink } from '../../data/site/contact';
import '../../components/content/ContentPage.css';
import '../../pages/locations/LocationPage.css';

/* /thank-you — shown only after a form was delivered successfully
   (contact form or free audit form). noindex, not in the sitemap. */
const ThankYou = () => {
  const { state } = useLocation();
  const name = state && state.name ? String(state.name).split(' ')[0] : '';
  const fromForm = !!(state && state.source);
  const waApi = !!(state && state.topic === 'whatsapp-api');

  useEffect(() => {
    // Fire conversions only when the visitor arrived from a real form submit
    // (state.source is set by AuditForm / Contact). A direct visit or a
    // refresh of /thank-you does not count as a lead.
    if (!fromForm) return;

    // ---------------------------------------------------------------------
    // CONVERSION TRACKING SPOT — add your real codes here, nothing is active yet.
    //
    // GA4: the form already sends a `generate_lead` event
    //      (src/utils/leadTracking.js). Mark it as a Key event in GA4.
    //
    // Meta Pixel: the form already sends fbq('track', 'Lead'). If you prefer
    //      to count the lead on this page instead, move it here:
    //   if (typeof window.fbq === 'function') window.fbq('track', 'Lead');
    //
    // Google Ads: paste the conversion snippet from Google Ads → Goals →
    //      Conversions (it gives you the real send_to value), e.g.:
    //   if (typeof window.gtag === 'function') {
    //     window.gtag('event', 'conversion', { send_to: 'AW-XXXXXXXXX/XXXXXXXX' /* your real conversion ID/label */ });
    //   }
    // ---------------------------------------------------------------------
  }, [fromForm]);

  return (
    <PageTransition>
      <Seo path="/thank-you" noindex breadcrumbs={[]} />
      <section className="loc-section content-section">
        <div className="container">
          <div className="loc-block thanks">
            <span className="thanks-ico" aria-hidden="true"><FiCheckCircle /></span>
            <h1 className="section-title">Thank you{name ? `, ${name}` : ''} — we have your request</h1>
            <p className="loc-text">
              {waApi
                ? 'Your demo request reached us. We will contact you on WhatsApp or by phone to set it up.'
                : 'Your details reached us. We will look at your business and get back to you on WhatsApp or by phone as soon as we can on working days.'}
            </p>
            <h2 className="cb-chips-title">What happens next</h2>
            {waApi ? (
              <ol className="thanks-steps">
                <li>We agree on a time and ask how you handle chats and orders today. Our technology partner may join the demo.</li>
                <li>You see the inbox, broadcasts and bot builder with an example from your kind of business.</li>
                <li>We suggest a plan, list the documents you need and send a custom quote in writing.</li>
              </ol>
            ) : (
            <ol className="thanks-steps">
              <li>We review your website, Google Business Profile and how you show up in local search.</li>
              <li>We send you the main issues and the first fixes we would make, in plain language.</li>
              <li>If you want help, we share a written plan with a fixed quote. No pressure if you don&apos;t.</li>
            </ol>
            )}
            <div className="cta-buttons is-center">
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-primary" data-cta="thank_you">
                <FaWhatsapp aria-hidden="true" /> Want a faster reply? WhatsApp us
              </a>
              <a href={`tel:${CONTACT.phoneTel}`} className="btn-outline" data-cta="thank_you">Call {CONTACT.phoneDisplay}</a>
            </div>
            <p className="loc-text thanks-more">
              Meanwhile, see our <Link to="/case-studies" className="content-link">case studies</Link> or{' '}
              <Link to="/portfolio" className="content-link">websites we have built</Link>.{' '}
              <Link to="/" className="content-link">Back to home <FiArrowRight aria-hidden="true" /></Link>
            </p>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default ThankYou;
