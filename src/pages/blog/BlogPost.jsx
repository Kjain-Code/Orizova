import React from 'react';
import QuickAnswer from '../../components/content/QuickAnswer';
import sectionAnswers from '../../data/blog/answers';
import { useParams } from 'react-router-dom';
import PageBanner from '../../components/common/PageBanner';
import PageTransition from '../../components/layout/PageTransition';
import CtaBand from '../../components/common/CtaBand';
import Seo, { SITE_URL, SITE_NAME } from '../../components/seo/Seo';
import { readRouteMeta } from '../../data/site/routeMeta';
import { CtaButtons, Faqs, Prose, Inline, faqSchema } from '../../components/content/ContentBlocks';
import posts, { AUTHOR } from '../../data/blog';
import BlogCards, { formatDate } from '../../components/common/BlogCards';
import NotFound from '../core/NotFound';
import AuditCtaBox from '../../components/common/AuditCtaBox';
import auditCtaPosts from '../../data/blog/auditCta';
import { focusIndustries } from '../../data/site/siteIndex';

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

const BlogPost = () => {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return <NotFound />;

  const path = `/blog/${post.slug}`;
  // Freshness signal for search and AI engines: last meaningful update.
  const modified = post.updated || (readRouteMeta(path) || {}).lastmod || post.date;
  const crumbs = [{ name: 'Blog', path: '/blog' }, { name: post.title, path }];
  const hasAudit = Object.prototype.hasOwnProperty.call(auditCtaPosts, post.slug);
  const auditFocus = hasAudit && auditCtaPosts[post.slug] ? focusIndustries.find((f) => f.slug === auditCtaPosts[post.slug]) : null;
  const auditAfter = Math.max(0, Math.floor(post.sections.length / 2) - 1);
  const related = posts.filter((p) => p.slug !== post.slug && p.category === post.category)
    .concat(posts.filter((p) => p.slug !== post.slug && p.category !== post.category))
    .slice(0, 3);

  return (
    <PageTransition>
      <Seo speakable
        path={path}
        type="article"
        breadcrumbs={crumbs}
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.title,
            description: post.excerpt,
            datePublished: post.date,
            dateModified: modified,
            articleSection: post.category,
            isPartOf: { '@id': `${SITE_URL}/#website` },
            about: post.category,
            mainEntityOfPage: `${SITE_URL}${path}`,
            image: `${SITE_URL}/og-image.png`,
            author: { '@type': 'Organization', name: AUTHOR.name, url: SITE_URL },
            publisher: { '@id': `${SITE_URL}/#organization`, name: SITE_NAME },
            inLanguage: 'en-IN',
          },
          ...(post.faqs && post.faqs.length ? [faqSchema(post.faqs)] : []),
        ]}
      />
      <PageBanner crumbs={crumbs} title={post.title} subtitle={post.excerpt} chips={post.chips || [post.category, `${post.readMins} min read`, 'Guide', 'India']} actions={false} />
      <section className="loc-section content-section">
        <div className="container">
          <article className="article">
            <div className="article-byline">
              <span>By <strong>{AUTHOR.name}</strong></span>
              <span>Published <time dateTime={post.date}>{formatDate(post.date)}</time></span>
              {modified !== post.date && <span>Updated <time dateTime={modified}>{formatDate(modified)}</time></span>}
              <span>{post.readMins} min read</span>
              <span>{post.category}</span>
            </div>
            <QuickAnswer answers={sectionAnswers} path={path} label="Short answer" />
            {post.intro.map((p) => <p className="loc-text" key={p.slice(0, 30)}><Inline text={p} /></p>)}

            <nav className="article-toc" aria-label="In this article">
              <h2>In this article</h2>
              <ol>
                {post.sections.map((s) => (
                  <li key={s.h2}><a href={`#${slugify(s.h2)}`}>{s.h2}</a></li>
                ))}
              </ol>
            </nav>

            {post.sections.map((s, i) => (
              <React.Fragment key={s.h2}>
                <div id={slugify(s.h2)}>
                  <Prose {...s} variant="article" />
                </div>
                {hasAudit && i === auditAfter && (
                  <AuditCtaBox
                    cta="blog_audit_box"
                    industry={auditFocus ? { slug: auditFocus.slug, name: auditFocus.label } : null}
                  />
                )}
              </React.Fragment>
            ))}

            {post.faqs && post.faqs.length > 0 && <Faqs faqs={post.faqs} h2="Quick answers" />}

            <div className="loc-block">
              <h2 className="section-title content-h2">Need help with this?</h2>
              <p className="loc-text">Talk to Orizova Digital — we&apos;ll look at your situation and suggest practical next steps.</p>
              <CtaButtons />
            </div>
          </article>

          <div className="loc-block">
            <span className="section-tag">Keep reading</span>
            <h2 className="section-title content-h2">Related articles</h2>
            <BlogCards items={related} />
          </div>
        </div>
      </section>
      <CtaBand title="Ready to grow online?" subtitle="Websites, SEO and ads for businesses across India." />
    </PageTransition>
  );
};

export default BlogPost;
