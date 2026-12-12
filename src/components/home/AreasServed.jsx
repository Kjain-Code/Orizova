import React from 'react';
import Inline from '../content/Inline';
import './AreasServed.css';

/* Home FAQ — the 8 questions people ask most before contacting us. The
   FAQPage schema on the home page is built from this same list (Home.jsx),
   so the visible answers and the schema always match. City pages are linked
   from the footer and /locations, so the old city grid is gone from here. */
export const homeFaqs = [
  ['What services does Orizova offer?', 'Website development, e-commerce stores, mobile apps, SEO and local SEO, AI search optimization, Google Ads, Meta Ads, social media marketing, video editing, AI videos and branding — see [all services](/services).'],
  ['How much does a website cost?', 'It depends on the pages and features you need. A business website or landing page costs much less than a custom web app or online store. Share your requirement and we will send a clear, fixed quote.'],
  ['How long does it take to launch a website?', 'A focused business website or landing page usually goes live within a few weeks once content is ready. Larger websites, online stores and apps are planned in clear milestones.'],
  ['What happens after I ask for a free audit?', 'We reply on WhatsApp within 24 working hours. Then we review your website, Google Business Profile and how you show up in local search, and send you the top fixes in plain language. If you want help with them, we send a fixed quote — no obligation.'],
  ['How will I know if it is working?', 'Calls, WhatsApp clicks and form enquiries are tracked from day one, and you get a plain-language monthly report showing the work done and the enquiries from each channel.'],
  ['Will I own my website, domain and ad accounts?', 'Yes. Domains are registered in your name, ad accounts and Google Business Profile stay yours, and the website is handed over to you. We work inside your accounts with partner access.'],
  ['Which industries do you work with?', 'Mainly clinics, real estate, coaching and education, architects and interior designers, and D2C brands — plus restaurants, hotels, salons, manufacturers, startups and more. See [industries we serve](/industries).'],
  ['Do you work with businesses outside Noida and Delhi NCR?', 'Yes — most of our work is remote. We plan over calls and WhatsApp and share progress online, so a business in Lucknow, Jaipur, Hyderabad or Mumbai gets the same service as one in Noida. See [cities we serve](/locations).'],
];

const HomeFaq = () => (
  <section className="areas-section home-faq-section" aria-labelledby="home-faq-h">
    <div className="container">
      <div className="home-faq">
        <h2 className="section-title text-center" id="home-faq-h">Frequently Asked <span>Questions</span></h2>
        {homeFaqs.map(([q, a]) => (
          <details key={q} className="home-faq-item">
            <summary>{q}</summary>
            <p><Inline text={a} /></p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default HomeFaq;
