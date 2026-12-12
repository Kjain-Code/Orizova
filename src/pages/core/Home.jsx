import React from 'react';
import Seo from '../../components/seo/Seo';
import Hero from '../../components/home/Hero';
import HomeResults from '../../components/home/HomeResults';
import Services from '../../components/home/Services';
import WhyUs from '../../components/home/WhyUs';
import FeaturedWork from '../../components/home/FeaturedWork';
import HomeFaq, { homeFaqs } from '../../components/home/AreasServed';
import CtaBand from '../../components/common/CtaBand';
import { HomeIndustries, LatestPosts } from '../../components/home/HomeExtras';
import { HowWeWork } from '../../components/home/HomeSections';
import { ProblemsWeFix } from '../../components/home/TrustSections';
import PageTransition from '../../components/layout/PageTransition';
import AuditForm from '../../components/common/AuditForm';

/* Home page, conversion-first: proof → problems → services → industries →
   process → why us → work → FAQ → guides → audit form → closing CTA.
   Cities are linked from the footer and /locations; the blog from the nav. */
const Home = () => {
  return (
    <PageTransition>
      <Seo
        page="home"
        schema={[{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: homeFaqs.map(([q, a]) => ({
            '@type': 'Question',
            name: q,
            acceptedAnswer: { '@type': 'Answer', text: a.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') },
          })),
        }]}
      />

      <div className="home-page">
      <Hero />
      <HomeResults />
      <ProblemsWeFix />
      <Services />
      <HomeIndustries />
      <HowWeWork />
      <WhyUs />
      <FeaturedWork />
      <HomeFaq />
      <LatestPosts />
      <section className="home-audit">
        <div className="container">
          <AuditForm id="audit" source="home_audit_form" />
        </div>
      </section>
      <CtaBand to="/#audit"
        title="Ready for More Enquiries?"
        subtitle="Get a free audit of your website and Google listing — the top fixes reach you on WhatsApp within 24 working hours."
      />
      </div>
    </PageTransition>
  );
};

export default Home;
