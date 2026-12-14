import React, { Suspense, lazy } from 'react';
import Seo from '../../components/seo/Seo';
import Hero from '../../components/home/Hero';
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

/* Below-the-fold sections load as separate chunks so the hero's JavaScript
   stays small. The pre-rendered HTML already contains them (the prerender
   waits for lazy parts), and their CSS ships in the main stylesheet, so
   nothing shifts while the chunk downloads. */
const loadGrowth = () => import('../../components/home/HomeGrowth');
const IntroSplit = lazy(() => loadGrowth().then((mod) => ({ default: mod.IntroSplit })));
const TrackingSplit = lazy(() => loadGrowth().then((mod) => ({ default: mod.TrackingSplit })));
const ToolkitStrip = lazy(() => loadGrowth().then((mod) => ({ default: mod.ToolkitStrip })));
const GoalPicker = lazy(() => import('../../components/common/GoalPicker'));

/* Home page order: hero → growth partner → problems → services →
   industries → goal picker → process → measurement → why us → work →
   toolkit → FAQ → guides → audit form → closing CTA.
   Cities are linked from the footer and /locations. */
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
      <Suspense fallback={null}><IntroSplit /></Suspense>
      <ProblemsWeFix />
      <Services />
      <HomeIndustries />
      <Suspense fallback={null}><GoalPicker id="goal-picker" /></Suspense>
      <HowWeWork />
      <Suspense fallback={null}><TrackingSplit /></Suspense>
      <WhyUs />
      <FeaturedWork />
      <Suspense fallback={null}><ToolkitStrip /></Suspense>
      <HomeFaq />
      <LatestPosts />
      <section className="home-audit">
        <div className="container">
          <AuditForm id="audit" source="home_audit_form" />
        </div>
      </section>
      <CtaBand to="/#audit"
        title="Ready for More Enquiries?"
        subtitle="Get a free audit of your website and Google listing — we reply on WhatsApp within 24 working hours."
      />
      </div>
    </PageTransition>
  );
};

export default Home;
