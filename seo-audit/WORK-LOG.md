# Work Log — Orizova SEO project

Running list of every file created or changed in your project folder.

## 1 Oct 2026 — Phase 0–2 (research & plan only, no site code changed)
| File | Action | Why |
|---|---|---|
| seo-audit/references-extract.md | created | Phase 1A – competitor extraction |
| seo-audit/current-site-audit.md | created | Phase 0 + 1B – our codebase & site audit |
| seo-audit/gap-analysis.md | created | Phase 1C – gaps vs competitors |
| seo-audit/keyword-map.csv | created | Phase 1C – keyword → page map |
| seo-audit/site-plan.md | created | Phase 2 – plan awaiting approval |
| seo-audit/WORK-LOG.md | created | This log |

No source files, pages or URLs were modified.

## 2 Oct 2026 — Phase 3–5 (build, verify, handover)
**New files**
- vercel.json, public/.htaccess, public/og-image.png
- src/ssr-entry.jsx
- src/components/ContentBlocks.jsx, ContentPage.css, BlogCards.jsx, HomeExtras.jsx
- src/pages/CityServicePage.jsx, IndustriesPage.jsx, IndustryPage.jsx, BlogIndex.jsx, BlogPost.jsx, FaqPage.jsx, LegalPage.jsx, PortfolioDetail.jsx
- src/data/siteIndex.js, src/data/pages/{servicePages,cityServices,industries,faqs,legal}.js, src/data/blog/{index,posts-a,posts-b}.js
- src/assets/videos-web/*.mp4 (11) + posters/*.webp (11)
- seo-audit/TODO-placeholders.md, seo-audit/HANDOVER.md

**Changed files**
- package.json (esbuild devDependency), package-lock.json (re-synced)
- scripts/prerender.js (full static rendering, 404.html, sitemap, robots)
- public/index.html, public/manifest.json (brand name, GSC note)
- src/App.js (new routes, AppShell for prerender, no blank flash), src/index.js (prerender hand-off, optional GA4)
- src/components: Seo, Navbar(+css), Footer(+css), Hero(+css), About, WhyUs, Contact, AreasServed, Services, ServicesDetail, Projects, CreativeRingGallery, FeaturedWork & Preloader (brand name only)
- src/data: seo.json, services.js, locations.js, projects.js, contact.js, creativeWork.js
- src/pages: Home, ServicePage, ServicesPage, LocationPage, AboutPage, ContactPage, Portfolio, CreativeWork

**Not deleted:** original videos in src/assets/videos/ (now unused) and portfolio .jpg originals.

## 7 Oct 2026 — Indexing-readiness audit & fixes
Live site checked: all 52 URLs in sitemap, robots.txt OK, www→apex and trailing-slash redirects OK, unknown URLs return a real 404, full HTML is pre-rendered. Site is **not yet indexed** (no results for the domain or brand) — the main blocker is discovery (Search Console, Business Profile, links), not code.

**Fixed in code**
- Desktop CLS ≈ 0.43 on every inner page → 0: styles for code-split pages now ship in main.css (src/index.js), so pre-rendered pages no longer paint unstyled then jump.
- Truncated H1s: heading split dropped text after the second break (e.g. Local SEO page H1 lost "in Delhi NCR & Chandigarh", Meta Ads/Video/Real-estate lost their tails). New `splitHeading()` in PageBanner.jsx; em dash kept as separator.
- Weak H1s rewritten: About, Contact, 4 portfolio case studies (seo.json + pages).
- Internal links: new `guideIndex`/`RelatedGuides` — every blog post now linked from the service, industry and city pages it supports (posts went from 3–5 to 7–26 internal links); industries hub links industry guides; case studies link to service + industry pages.
- Mobile tap targets: footer, legal and "Available in" city links now ≥ 28–32px tall.
- Verification: GOOGLE_SITE_VERIFICATION / BING_SITE_VERIFICATION in .env.production are injected into every page by prerender.js.
- IndexNow (Bing/Yandex): key in .env.production, key file generated at build, `npm run indexnow` submits all URLs.
- Source maps no longer published (GENERATE_SOURCEMAP=false).
- Removed inaccurate geo.region=IN-UP meta (site also serves Delhi & Chandigarh).
- Sitemap lastmod updated for changed pages.
- Stale unit test fixed (brand name + jsdom matchMedia/scrollTo stubs).

**Verified**: build ✅, ESLint 0 errors ✅, test ✅, 52 pages + 404 pre-rendered, unique title/description/canonical on all, 1 H1 each, all JSON-LD valid, 0 broken internal links, 0 horizontal scroll at 390px, CLS 0 desktop & mobile, no console errors.

## 24 Oct 2026 — AEO + GEO layer (answer engines & AI assistants)
See seo-audit/AEO-GEO.md for the full explanation and off-site checklist.

**New files**
- src/data/answers.js — quick answer (+ blog takeaways) for 55 pages
- src/data/facts.js — brand fact sheet (single source for About, llms.txt)
- seo-audit/AEO-GEO.md

**Changed files**
- src/components/ContentBlocks.jsx — QuickAnswer + FactSheet components
- src/components/ContentPage.css — styles for .qa and .facts
- src/components/Seo.jsx — WebPage schema (dateModified, speakable), OfferCatalog, knowsLanguage
- src/pages/* (Home, Services, Service, Location, CityService, Industries, Industry, Blog index, BlogPost, Portfolio, PortfolioDetail, CreativeWork, About, Contact, FAQ) — QuickAnswer added; BlogPost dateModified/Updated; About fact sheet
- src/components/AreasServed.jsx — Varanasi added to home FAQ (consistency)
- src/ssr-entry.jsx — exports data for llms.txt
- scripts/prerender.js — robots.txt with named AI crawlers, /llms.txt, /llms-full.txt
- public/robots.txt, vercel.json, public/.htaccess — AI bots + noindex header for llms files
- src/data/seo.json — lastmod 2026-10-24 for the 55 updated pages

**Verified**: build ✅, ESLint 0 errors ✅, test ✅, 57 pages pre-rendered, all JSON-LD valid, 1 H1 per page, quick answer on all 55 target pages, no horizontal scroll at 390px, no page errors.

## 24 Oct 2026 — Structure, India-wide main pages, locations hub, full test
**Site structure (URLs unchanged — no redirects needed)**
- Main pages target all of India: home, /services/*, /industries/* (H1, title, description, banner, schema areaServed = India).
- Location pages stay local: /locations/<city>, /locations/<city>/<service>.
- NEW hub page /locations (LocationsPage.jsx) linking every city and city×service page; added to navbar, footer ("Local Pages"), sitemap, llms.txt.
- Breadcrumbs now visible on every inner page (PageBanner `crumbs`) and match the BreadcrumbList schema; city pages: Home › Locations › City › Service.

**Code folder structure** (see README.md): src/components/{layout,seo,common,content,home,sections}, src/pages/{core,services,locations,industries,blog,work}, src/data/{site,services,locations,industries,work,blog}. Quick answers split per section (data/<section>/answers.js). Unused Preloader removed.
- Old copies of moved files are removed by running `cleanup-old-files.bat` once (double-click in the frontend folder).

**Content & design fixes**: honest "Why us" points, home section headings India-wide, service cards button always visible (was hover-only, invisible on phones), compact service cards on phones, floating buttons stacked on the right on phones (left button covered text), service counts read from data, ≥44px tap targets on small links.

**Tested**: build ✅ (58 pages + 404), ESLint 0 ✅, test ✅, axe WCAG 2 A/AA: 0 violations on all pages ✅, 0 broken internal links ✅, 1 H1 per page ✅, no horizontal scroll at 390px ✅, no JS errors ✅. Lighthouse mobile (with compression like Vercel): Performance ~91, Accessibility 100, Best Practices 100, SEO 100; CLS 0.

## 25 Oct 2026 — Pan-India city pages, 19 industries, quick-answer redesign
**Navigation & layout**
- "Locations" removed from the main menu (we work pan-India). City pages stay for SEO, linked from a quiet "Serving businesses across India" strip in the footer, a one-line city list on the home page, the /locations hub (now grouped by zone) and in-page links.
- "In India" removed from visible H1s on the service pages, /services and /about (titles and meta descriptions still mention India for ranking).
- Quick answer box redesigned as a quiet "In short" row and moved below the page intro on every template (blog posts keep a compact short answer at the top).
- Instagram floating button moved to the right, above WhatsApp (it covered text on the left); hero sparkle moved off the "Leads, Not Likes" card.

**New pages (65 new URLs → 123 total)**
- 17 new city/locality hubs, each with a website-development and an SEO page (51 pages): Lucknow, Indirapuram, Gurugram, Faridabad, Greater Noida, Meerut, Mohali, Panchkula, Jaipur, Agra, Kanpur, Dehradun, Ludhiana, Hyderabad, Pune, Bengaluru, Mumbai. Each is written for its own market (localities, industries, landmarks) — max 6-word-shingle overlap between any two city pages ≈ 23%, all from shared template sections.
- 14 new industry pages: dental clinics, skin/hair/aesthetic clinics, home services, hotels & travel, weddings & events, e-commerce & D2C, retail & showrooms, manufacturers & exporters, education, salons, fitness & wellness, professional services, immigration consultants, startups & SaaS. /industries is grouped into 7 sectors.

**Linking**
- Service pages link to their relevant industries ("… for your industry") and to every city page for that service; city hubs link to nearby cities in the same zone, then the rest of India; service cards on city hubs point to the city-specific page where one exists.
- Blog guides now linked from the new city and industry pages (guideIndex).
- First trusted outbound links added (Google Search Central, web.dev Core Web Vitals, Google Business Profile ranking & guidelines, Google Ads healthcare policy, Meta Advertising Standards).
- Organization schema areaServed and facts.js / llms.txt now list all cities and 19 industries.

**Tooling**: `npm run sync-pages` (scripts/sync-pages.js) keeps seo.json and siteIndex.js in sync with the city/industry files.

**Tested**: build ✅ (123 pages + 404), 1 H1 per page ✅, 0 broken internal links ✅, all JSON-LD valid ✅, no duplicate titles/descriptions ✅, all titles ≤ 60 chars ✅, no horizontal scroll at 390px ✅.

## 2026-10-25 — Competitor gap work (digitalnotebook, techmagnate, buffetism, matebiz, invoidea)

- New service **AI Search Optimization (AEO / GEO)** at /services/ai-search-optimization — answer-first content citing Google's "AI features and your website" and OpenAI's crawler docs; added to nav, footer, schema, facts, FAQs, llms.txt and the home/services grids.
- Home: outcome-led hero ("Get Found on Google & AI Search. Turn Visitors into Enquiries"), WhatsApp CTA, honest 12+ / 19+ stats; new "Problems We Fix" section (pain → fix → service); "Our Toolkit" section; reviews section that appears automatically once real reviews are added (src/data/site/reviews.js); home FAQ expanded (AI search, ownership, reporting, remote work).
- /about redesigned: story split with illustration, values, services, process, industries and cities, toolkit.
- /faq: new "AI search" group.
- 3 new blog posts: get-recommended-by-chatgpt-google-ai, website-visitors-but-no-enquiries, how-to-choose-digital-marketing-agency — each linked from relevant service, industry and city pages via guideIndex.

**Tested**: build ✅ (127 pages + 404), 0 broken internal links ✅, all JSON-LD valid ✅, no duplicate titles ✅, 1 H1 per page and no horizontal scroll at 390px ✅.

## 3 Nov 2026 — SEOptimer audit fixes + portfolio update
Portfolio redesign files (Projects, Portfolio, PortfolioDetail, CreativeWorkSections, creativeWork/projects/answers data, orizova-digital.webp, seo.json route) added from orizova-updates.zip.

**SEOptimer (orizovadigital.co.in, grade A) — fixed in code**
- Title tag 61 → 58 chars: "Web Development & Digital Marketing Agency India | Orizova". Home description now also mentions Google Maps (154 chars).
- Clear-text email removed from the HTML of every page: new components/common/EmailLink.jsx (address shown as user<span>@</span>domain, mailto: attached after load), JSON-LD writes "@" as @, contact quick answer and one blog line reworded, form placeholder changed.
- Inline styles: 3,258 → 102 across the site, home page 0. Brand colours now come from classes (src/utils/tone.js + src/styles/tones.css); other one-off styles moved to src/styles/utilities.css; prerender drops framer-motion's finished "opacity:1;transform:none".
- Analytics: when REACT_APP_GA_ID is set, prerender.js writes the GA4 tag into every page's <head> (library still loads after page load).
- X and YouTube: contact.js has xUrl / youtubeUrl slots; once filled, footer icons and schema sameAs update automatically.

**Other fixes**: /portfolio quick answer + meta description now include the Orizova case study; PageSpeed ring labels no longer run together on phones (portfolio cards); footer email stays on one line.

**Tested**: build ✅ (128 pages + 404), ESLint 0 ✅, test ✅, titles 30–60 chars on all pages ✅, 0 pages with plain-text email ✅, no JS/hydration errors ✅, no horizontal scroll at 390px ✅, before/after screenshots of 14 key pages compared — only intended changes.

## 3 Nov 2026 (later) — blank page after deploy fixed
Live /portfolio and /creative-work showed only the navbar when opened from a tab loaded before the latest deploy: the page's JS file name had changed, the download failed and React waited forever. App.js now retries the download, reloads the page once (max once per 30 s) to get the new files, and if it still fails keeps the pre-rendered page (or a "Refresh page" message) instead of a blank screen. Tested: forced chunk failures recover; normal navigation between all pages OK; build ✅ lint ✅ test ✅.

## 4 Nov 2026 — visible breadcrumbs removed
The "Home › Services › …" line above the H1 is gone from every page (PageBanner.jsx no longer renders it; its CSS removed). Pages still pass `crumbs`, which PageBanner ignores. The BreadcrumbList schema in <Seo> is unchanged, so Google can still show the path in search results. Tested: 0 pages with a visible breadcrumb, banners checked on desktop + mobile, build ✅ lint ✅ test ✅.

## 4 Nov 2026 — 3 new blog posts + richer blog formatting
**New posts** (src/data/blog/posts-d.js, newest first on /blog and the home page):
- /blog/how-long-does-seo-take — SEO timeline (cites Google's "Do you need an SEO?"; our own Search Console numbers from the case study)
- /blog/shopify-vs-woocommerce-vs-custom-website-india — e-commerce platform comparison (Shopify India prices/fees dated Nov 2026, linked to official pricing)
- /blog/google-ads-cost-india — how Google Ads cost works + budget formula (Google's 2× daily / 30.4× monthly rule linked; example numbers labelled)

Each has a short answer + takeaways (data/blog/answers.js), FAQ schema, seo.json route (title ≤60, description 120–160), sitemap entry, and guideIndex links from the related service, industry and city pages (22–42 linking pages each). Older posts now link to them (local SEO checklist, Delhi NCR cost guide, business-website guide, Meta vs Google). /blog meta description and hub answer updated.

**New blog blocks** (ContentBlocks.jsx Prose, article variant + ContentPage.css): `steps` (numbered cards), `table` (comparison table, swipe on mobile), `tip` (callout: tip / warn / example).

**Tested**: build ✅ (131 pages + 404), lint ✅, test ✅, 0 broken internal links, all JSON-LD valid, 1 H1 per page, titles 30–60 ✅, desktop + mobile screenshots checked.

## 4 Nov 2026 — blank white page fixed
Symptom on the live site: some pages stayed an empty cream screen (tab showing the URL instead of the title) until refreshed. Reproduced locally: when any error happens while React starts, React removed the whole pre-rendered page and the static <title> had already been removed — exactly that screen.
- src/index.js: `RootSafety` boundary around the app. On any crash the pre-rendered page (and its title) stays on screen, links keep working as normal links, and the error is logged in the console as "[orizova] page error …". React 19 `onUncaughtError` also logs.
- scripts/prerender.js: title, description, canonical, OG and verification tags now sit right after the viewport tag, before the inline CSS (title at ~250 bytes instead of ~130 KB), so the tab title shows immediately.
Tested: forced crash → page still shown (old build: blank); no hydration errors on key pages; first paint < 1 s with mobile network + CPU throttling; build ✅ lint ✅ test ✅.

## 4 Nov 2026 — full-site QA pass
Checked all 131 pages on mobile (390 px) and desktop: no JS or hydration errors, no horizontal scroll, no broken images, every image has alt text, no empty links, exactly 1 H1 per page, 0 broken internal links, all JSON-LD valid.
Fixed:
- Accessibility (axe WCAG 2 A/AA, all pages): 8 issues → 0. Small gold labels (eyebrow tags, "In short", case-study kicker, contact kicker) now use `--gold-text: #A85507` (contrast 4.9–5.3:1, was 3.8–4.1); industries WhatsApp button green #15803D (white text 5:1, was 2:1); decorative 01/02/03 numbers drawn by CSS; case-study link's accessible name includes its visible URL.
- Images: logo.webp 243×180 21 KB → 216×160 14 KB (still 2× for the hero); morphic-spaces.webp 1400 px 106 KB → 1000 px 61 KB.
Lighthouse (mobile, local): accessibility 100, best practices 100, SEO 100 on home, portfolio, industries, contact, blog post; performance 89–95 locally (no CDN).

## 9 Nov 2026 — AI video production service + SEO cluster
**New service (Create group):** /services/ai-video-production (pillar, in navbar, home grid, footer, /services hub) plus specialised pages /services/ai-ugc-videos, /services/ai-product-videos, /services/ai-avatar-videos (`parent` field in services.js — the default export stays top-level only; `allServices` includes the sub-pages). Copy in src/data/services/aiVideoPages.js: formats, AI vs shoot table, process, who it's for, AI labels/consent rules (India IT Rules amendment in force 20 Feb 2026, YouTube & Meta labels, ASCI draft May 2026), cost factors, FAQs.
**City pages:** /locations/{delhi,noida,gurugram,mumbai,bengaluru,chandigarh}/ai-video-production — src/data/locations/aiVideoCities.js, each written for its market and languages.
**Blogs (posts-e.js):** /blog/ai-ugc-video-ads-guide, /blog/ai-video-production-cost-india, /blog/ai-video-vs-traditional-video-shoot.
**Video samples:** new `videos` content block shows creativeWork items with category "AI Videos" (optional `kind`: ugc | product | avatar | reel | explainer); until samples are added it shows a "get samples on WhatsApp" box. How to add a video is documented at the top of creativeWork.js. CreativeWorkSections now exports a reusable VideoGrid.
**Also:** quick answers, seo.json routes (titles ≤60, descriptions 120–160), facts, /services /creative-work and home answers, GoalPicker "AI video ads" goal, illustrations for the 4 services, guide links from service/industry/city pages.
**Fixes found while testing:** (1) the blog `steps` CSS added on 4 Nov used `.cb-step`, which clashed with the existing "Our process" timeline and broke it on every service/city page — blog steps renamed to `.cb-astep*`; (2) AI Search Optimization showed an arrow icon in the mega menu (FiCpu was missing from Navbar ICONS); (3) home service grid CTA now fills the last row when one card is left over.
**Tested:** build ✅ 144 pages, lint ✅, test ✅, 0 broken links, all JSON-LD valid, axe 0 violations on all pages, no JS errors / horizontal scroll on any page (390 px + desktop), screenshots checked.

## 13 Nov 2026 — 5 new commercial-intent blogs
- New file src/data/blog/posts-f.js: meta-ads-cost-india, seo-cost-india, whatsapp-marketing-for-business-india, social-media-marketing-cost-india, b2b-lead-generation-manufacturers-india.
- Wired into blog/index.js, blog/answers.js (quick answers), siteIndex.js (postsIndex = home "From the blog" cards, guideIndex = links from service/industry/city pages), seo.json routes (149 pages in sitemap), site/answers.js and /blog description.
- QA: CI build pass, 0 broken links, JSON-LD valid, axe 0 violations, sweep clean on 149 pages.

## 23 Nov 2026 — Proof of work: Case Studies, home Results strip, posters
**New page /case-studies** (src/pages/work/CaseStudies.jsx + .css, classes `csx-*`): one card per case study — Industry · Type · City (no client name), result headline, big number, 3 stats (days of ads, avg cost per enquiry, total ad spend), "What we did" (3 points), date range, link to the matching service. Below: Reviews section (hidden while reviews.js is empty), "Ad Creatives We've Made" (first 4 items of creativeWork.js) and CTA. ItemList JSON-LD, quick answer in site/answers.js, seo.json route (title 48, description 138), Navbar + Footer links. Sitemap now 189 URLs.
**Data:** src/data/work/caseStudies.js — newest first; cost per enquiry and "~₹2.6K" spend are calculated from `enquiries` + `adSpend`, so they always match. Optional `creatives: [ids]` shows the ads used under a card. First entry: Real Estate · Villa Plots · Hyderabad — 39 WhatsApp enquiries, 6 days, ~₹67/enquiry, ~₹2.6K spend, 18–23 Nov 2026.
**Home:** src/components/home/ResultsStrip.jsx (+ .css, classes `rs-*`) after IntroSplit — 1–2 case studies: latest one's 4 numbers; 3+: totals (enquiries, campaigns, avg cost per enquiry, total spend); none: hidden. "View Case Studies" button.
**Testimonials:** existing reviews.js + `Reviews` component reused (home + /case-studies); stays hidden until a real review is added.
**Posters:** creativeWork.js items can now use `image` instead of `video`/`poster` (category "Ad Posters"); shown whole (no crop) over a blurred copy, opens full size on click. Files go in src/assets/creatives/ (README there). Tested with a temporary poster, then removed.
**Note:** the /case-studies quick answer (site/answers.js) quotes the Hyderabad numbers — update it when a bigger case study is added.
**Tested:** lint ✅, CI=true build ✅ (189 pages), test ✅, screenshots 390 px + 1366 px, no horizontal scroll, axe 0 violations on /case-studies and /creative-work, 1 H1 per page, new internal links all resolve.

## 23 Nov 2026 (later) — case study: spend corrected + proof sections
- caseStudies.js: Hyderabad villa plots ad spend corrected to ~₹4K (cost per enquiry now ~₹103, auto-calculated); quick answer in site/answers.js updated to match.
- New optional fields, each shown only when filled with real data: `note` (how enquiries are counted), `meta` (reach / impressions / clicks / CTR from Ads Manager), `daily` (enquiries per day → bar chart), `proof` (blurred Ads Manager / WhatsApp screenshots with full-size lightbox). Screenshots go in src/assets/case-studies/ (README with blur rules).
- Tested with temporary sample data + screenshot (removed): desktop 1366 px + mobile 390 px OK. Lint ✅ CI build ✅ (189 pages) test ✅.

## 23 Nov 2026 (11:10) — real Ads Manager proof on /case-studies
- Ad spend set to the exact Ads Manager total ₹2,626.75 (₹957.24 + ₹1,669.51; results 12 + 27 = 39) — the ~₹4K entered earlier did not match the screenshot. Cost per enquiry ~₹67. Quick answer updated.
- New `campaigns` field → "Meta Ads Manager report" table (campaign rows, results, cost per result, amount spent, total) with bars; stacks into cards on mobile.
- Proof screenshot src/assets/case-studies/hyd-plots-ads-manager.webp (cropped to the table, ad account name + profile picture blurred, browser tabs removed), opens full size.
- Lint ✅ CI build ✅ (189 pages); checked 1366 px + 390 px.

## 23 Nov 2026 (11:20) — SEO case study with Search Console proof
- caseStudies.js now has two kinds: `ads` (big number + stats calculated from enquiries/adSpend) and `seo` (big number + 3 stats given directly). Card, JSON-LD and home ResultsStrip read the shared `big` / `stats`; ResultsStrip totals count ads case studies only.
- New SEO case study (our own site, Delhi NCR): 4,030 impressions, 90 clicks, 2.2% CTR, avg position 30.5 — Google Search Console, last 3 months (11 Sep–22 Nov 2026). Screenshot src/assets/case-studies/orizova-search-console-3-months.webp (cropped to the Performance report). Links to /portfolio/orizova-digital and /services/seo.
- Cards are now one per row (max 900 px). Privacy line under screenshots is per case study (`proofNote`), so it only appears where something was actually blurred.
- /case-studies quick answer mentions the SEO numbers too. Lint ✅ CI build ✅ (189 pages); checked 1366 px + 390 px.

## 23 Nov 2026 (12:00) — Design upgrade: page-specific heroes (no more template banner)
Problem: every page opened with the same gradient banner + grid + orbit graphic + floating chips, which read as a WordPress theme.
- **Home** (src/components/home/Hero.jsx + Hero.css, classes `hm-*`): same H1/copy/CTAs/stats (LCP, SEO), new editorial type; right side shows real work — Morphic Spaces + WIPO Group screenshots in browser frames (link to case studies), a real reel (→ /creative-work) and the latest real result (39 enquiries → /case-studies). Removed blobs, doodles, rocket, floating badges, marquee.
- **New src/components/heroes/PageHeroes.jsx + .css** (classes `ph-*`), one composition per hub page, same H1 text as seo.json:
  - /services — interactive Build / Grow / Create catalogue with the service illustrations.
  - /industries — editorial numbered index of the 7 industry groups (jumps to each group).
  - /portfolio — image-led grid of the 5 real project screenshots.
  - /case-studies — evidence cards (big number + real Ads Manager / Search Console screenshot).
  - /creative-work — dark "cinema screen" with a fan of real reel posters.
  - /blog — magazine masthead with featured latest article + next articles.
  - /about — brand statement + the 4 working principles from facts.js.
  - /contact — WhatsApp / call / email / form as large direct options.
- **PageBanner** (all other pages: services, cities, industries, blog posts…): calm version — no grid/orbit/chips/shimmer; section label from crumbs; real "Proof, not promises" card (from caseStudies.js) on the right. `proof={false}` hides it.
- Anchors added: #all-services (ServicesPage), #work (CreativeWorkSections), #enquiry (Contact.jsx).
- QA: lint ✅, CI=true build ✅ (189 pages), test ✅, 1 H1 per page, no horizontal scroll at 1366/390 px, axe WCAG A/AA 0 violations on home, 8 hubs and sample deep pages, 0 broken internal links across all 189 pages (30,630 links), Services tabs tested, reduced-motion respected.
- Note: the brief mentioned Next.js / Tailwind / Sora / Space Grotesk — this site is React (CRA) with plain CSS and Bricolage Grotesque / Inter / Instrument Serif; kept the existing stack and fonts.

## 23 Nov 2026 (12:20) — tweaks after review
- Home hero: back browser mockup now FPS Subtitle (was WIPO Group). The "39 enquiries" chip replaced by "5 live websites you can open · 13 reels & ad videos" (counts from projects.js / creativeWork.js) → /portfolio.
- "39 enquiries" now appears only on /case-studies and in the home Results strip (not on every page). PageBanner right card is now "How we work" (first 3 working principles from facts.js) + link to real results.
- /portfolio hero: one large project (Morphic Spaces) instead of all 5 — the full project cards follow right below, so no repetition.
- Lint ✅ CI build ✅ (189 pages); checked 1366 + 390 px; slow-scroll check found no section stuck invisible.

## 24 Nov 2026 — Results strip removed from home
- Removed `<ResultsStrip />` from Home.jsx: the Hyderabad "39 enquiries" numbers now appear only on /case-studies (checked across all 189 built pages). ResultsStrip.jsx/.css are kept but unused, in case a results section is wanted again later.
- Lint ✅ CI build ✅ (189 pages).

## 24 Nov 2026 — Home hero: premium motion
- Hero.jsx/Hero.css: (desktop + mouse only, off for reduced motion) stage tilts in 3D and the website mockups / phone / card drift at different depths with the pointer; soft spotlight follows the pointer; slow ambient glow drift. Uses CSS variables + one requestAnimationFrame per frame, `translate` property so hover effects still work. No new packages.
- Phone mockup now plays the real "AI Luxury Villa Ad" reel (≈2.5 MB) — loaded only after the page has fully loaded + idle, desktop ≥1100 px, not on save-data; poster image shows until then (no LCP impact).
- Gold underline draws under "more enquiries."; shine sweep on the Get Free Consultation button; pulsing green dot on the "5 live websites" card.
- FloatingButtons.jsx: "Hi there" WhatsApp bubble no longer covers the first screen — shows after scrolling past it or after 25 s (was 6 s).
- Tested: lint ✅ CI build ✅ (189 pages); pointer tilt/drift, reel autoplay (muted), mobile (no effects, no video, no overflow), reduced-motion (all off), greeting appears only after scroll.

## 24 Nov 2026 — Social media management push (SEO + pricing)
Goal: rank for "social media management", "Instagram management", "Facebook page management", "LinkedIn management" + "<city>" and turn visitors into WhatsApp enquiries.
- **Pricing** (Kritika's price list): src/data/services/socialPricing.js — Brand Presence ₹6,000, Brand Accelerator ₹10,000 (most popular), Brand Domination ₹14,000 per month. New `pricing` content block (ContentBlocks.jsx, classes `cb-plan*`) with WhatsApp "Choose plan" buttons (pre-filled message), anchor #pricing; Offer/OfferCatalog schema (`socialOffers`) added automatically on any service or city page that shows the block.
- **Pillar** /services/social-media-marketing (URL unchanged): renamed "Social Media Management"; new content in src/data/services/socialPages.js — what we do monthly, platforms, process, real reels, industries, organic + ads, "what we will never do", city links, 10 FAQs; title/description/H1 + quick answer updated.
- **New sub-services** (parent social-media-marketing, navbar chips with Facebook/LinkedIn icons): /services/instagram-management, /services/facebook-page-management, /services/linkedin-management — each with own content, FAQs, pricing (LinkedIn quoted separately), quick answers and seo.json routes.
- **22 city pages** /locations/<city>/social-media-marketing (src/data/locations/socialCities.js) — local intro, business types, local notes, pricing, process, FAQs per city; titles "Social Media Management in <City> | Instagram & FB"; descriptions 147–159 chars. Synced with `npm run sync-pages` (city×service 110).
- **Blog**: new /blog/what-does-a-social-media-manager-do; /blog/social-media-marketing-cost-india retitled "Social Media Management Cost in India" with a plan table built from socialPricing.js; guides linked from all social pages.
- VideoSamples block: `all: true` shows any real video (not only AI) on social pages.
- QA: lint ✅ CI build ✅ (215 pages, sitemap 215), 0 broken internal links, axe 0 violations + no overflow on pillar, Instagram, Noida city, both blogs at 1366/390 px.

## 24 Nov 2026 (16:00) — Home hero: fuller right side
- Removed the gold underline under "more enquiries." (looked hand-drawn, not professional).
- Right side recomposed and taller (610 px): FPS Subtitle window top-right (shown whole), a **Google PageSpeed card** with the real mobile scores of morphicspaces.com from projects.js (94 / 100 / 100 / 100, tested 3 Nov 2026) with animated score rings, Morphic Spaces window below, phone with the reel and the "5 live websites" card. All layers keep the pointer depth effect.
- Note: the FPS screenshot itself is grey because their hero video had not loaded when it was captured — a fresh screenshot of fpssubtitle.com would look better.
- Lint ✅ CI build ✅; checked 1920 / 1366 / 390 px, no overflow.

## 24 Nov 2026 (16:30) — Home hero: showreel design
- Replaced the collage (two browser windows, PageSpeed card, "5 live websites" counter card) with a **showreel**: one large dark browser frame that cycles through real client websites — Morphic Spaces → FPS Subtitle → Ganesh Creation — every 5 s with a crossfade and slow zoom; address bar shows each site's real URL; project tabs underneath with a progress bar (click to switch, pauses on hover/focus, no autoplay for reduced motion); "All work" link. Each slide links to its case study.
- Real Google PageSpeed card (94 / 100 / 100 / 100, mobile) appears only while Morphic Spaces — the tested site — is on screen. Counter card removed (no "5 websites / 13 reels" numbers).
- Phone with the real AI villa reel kept beside the screen; pointer depth/tilt kept on desktop.
- New FPS Subtitle cover: src/assets/portfolio/fps-subtitle.webp replaced with the real hero ("Translate your vision with us for the world.") supplied by Kritika, cropped to the same 1000×423 ratio — also updates the portfolio pages.
- Lint ✅ CI build ✅ (215 pages); checked 1920 / 1366 / 390 px, slide change + tab click tested, no overflow.

## 24 Nov 2026 (evening) — Speed + responsive pass
Problem found: hub pages (Services, Industries, Portfolio, Case Studies, Creative Work, Blog, About, Contact) painted without their hero styles until a late CSS file loaded → page jumped (Case Studies CLS 0.36, mobile score 64). Hero text also started invisible (opacity 0) → slow LCP.
- index.js: PageHeroes.css, CaseStudies.css and the home styles now ship in the main stylesheet (CSS order verified identical to before).
- PageBanner.css / PageHeroes.css: hero text visible from first paint (movement-only animation, no hidden start).
- App.js: Home is code-split too → first JS download 180 KB → 137 KB (gzip) for every page.
- New components/content/Inline.jsx (home no longer pulls all ContentBlocks into the first download).
- Hero.jsx showreel: 720px copies for phones (assets/portfolio/small/), slides 2–3 load after the page has loaded.
- Case studies: 760px screenshot copies (assets/case-studies/small/) for hero + cards; full size opens on zoom.
- logo.webp resized 216×160 → 162×120 (19 KB → 9.5 KB).
- prerender.js: CSS inline limit 150 KB → 200 KB (CSS had crossed 150 KB, so it stopped being inlined).
Results (local Lighthouse, mobile): Home 95, Case Studies 96 (was 64), Delhi social 98, Services 95, Industries 97, Contact 97; desktop 100 on all tested; CLS 0 everywhere.
Responsive check: all 215 pages at 320/360/414/768/1024/1366 px → 0 pages with sideways scroll.

## 25 Nov 2026 — Speed pass 2 (fonts, faster clicks) + index check
Indexing (Search Console export 25 Nov, data till 16 Nov): 131 of 215 sitemap URLs indexed, 84 not indexed (list + Request-Indexing order sent as orizova-not-indexed-pages.csv). Google also indexed 3 stray URLs (2 on www., 1 old blog URL) — www should redirect to non-www in Vercel → Domains.
Speed:
- Fonts self-hosted: public/fonts/ (Inter 400–800, Bricolage Grotesque 600–800 w/ optical sizes, Instrument Serif italic; same as the old Google Fonts link). Google Fonts request removed from public/index.html. fonts.css loads without blocking first paint. vercel.json caches /fonts/* for 1 year (rename a file if you ever change it).
- ₹ sign gets its own ~1 KB font file, so price pages don't download the 60–85 KB Latin-Extended files.
- index.css: metric-matched fallback fonts (Arial / Roboto / Times / Noto Serif) + all font stacks updated → much less text jumping when the brand font arrives.
- App.js: page files prefetch on link hover/touch, and all page files load quietly after the first page is idle (skipped on Data Saver / 2G / 3G). Clicks between pages now ~70–170 ms locally.
- PageTransition: exit 0.4 s → 0.15 s, enter 0.3 s.
- Video previews (Creative Work cards): leaving a card now cancels the 2–9 MB download.
- Below-the-fold posters / portfolio shot now lazy; case-studies hero screenshot fetchpriority=high.
Checked: CI build, 0 sideways scroll on all 215 pages at 320/390/768/1366, SEO/Accessibility/Best-practices 100 (instagram-management), navigation + no console errors.
Known: 2 pages (services/instagram-management, services/google-ads) can still shift a little on slow phones when the heading font swaps (CLS ~0.15–0.2 in throttled test); most pages 0.

## 8 Dec 2026 — Creative Work: 3 new AI videos
**New files** (720p H.264 web copies + 360×640 posters + 240×427 phone posters, same as the other AI videos)
- src/assets/videos-web/ai-social-media-presenter.mp4 — AI male presenter, Orizova social media management ad
- src/assets/videos-web/ai-meta-ads-presenter.mp4 — AI female presenter, "Boost ≠ Ads" Meta ads explainer
- src/assets/videos-web/ai-christmas-story-film.mp4 — AI cinematic Christmas story film
- matching posters in src/assets/videos-web/posters/ and posters/sm/

**Changed:** src/data/work/creativeWork.js — ids 18 & 19 (kind "avatar"), id 20 (kind "reel"), all category "AI Videos". They also show on the AI video service pages automatically.


## 8 Dec 2026 (afternoon) — SEO audit: clinic websites + real price ranges
**Why:** Search Console (25 Nov export) showed 84 of 215 URLs not indexed, including /services/website-development, /services/google-ads and /services/ai-ugc-videos. Every "cost" guide had zero ₹ figures, so the site could not answer "kitne ki banti hai" / "how much does it cost" searches. There was also no page for "clinic / doctor website development".

**New pages**
- /services/clinic-website-development — src/data/services/clinicWebsitePage.js (sub-service of Website Development; shows in the Services menu). Includes a market price table, compliance section, process and 8 FAQs (FAQ schema).
- /blog/doctor-clinic-website-cost-india — src/data/blog/posts-h.js (new file, listed first in blog/index.js).

**Changed**
- Market ₹ ranges (clearly labelled "market ranges, not our price list") added as a first "Quick answer" table in: /blog/website-development-cost-india, /blog/meta-ads-cost-india, /blog/ai-video-production-cost-india; price FAQs and quick answers updated to match.
- /services/website-development: pricing table + 2 new FAQs; "Clinics & doctors" card now links to the clinic website page.
- /industries/clinics, /industries/dental-clinics, /industries/skin-hair-clinics: website cards link to /services/clinic-website-development.
- services.js (id 20), servicePages.js, services/answers.js, blog/answers.js, siteIndex.js (postsIndex, guideIndex, serviceIndustries), seo.json (2 routes + lastmod 2026-12-08 on 8 updated pages).

**Rule kept:** no Orizova prices invented. To show your own "starting from" price later, edit the Pricing block in clinicWebsitePage.js and the website-development Pricing block.

**Tested:** lint ✅, CI build ✅ (221 pages, sitemap 221 URLs), 0 broken internal links, 1 H1 per new page, FAQ + Service/BlogPosting schema present, no sideways scroll at 390 px, no console errors.

## 8 Dec 2026 (13:00) — Prices lowered
Kritika felt the ranges were too high. All ₹ tables/FAQs/quick answers now show typical small-agency & freelancer prices (lower end), e.g. single-doctor site ₹8,000–₹20,000, clinic with treatment pages ₹20,000–₹45,000, small business website ₹10,000–₹30,000, Meta ads management ₹8,000–₹25,000/month, AI UGC/presenter ad ₹3,000–₹15,000. Website-development page: price table moved into its own block ("How much does a website cost in India?") because the bullet layout doesn't render tables. Build ✅ lint ✅. Search Console now shows 208 pages indexed.

## 10 Dec 2026 — Full audit + lead tracking (branch seo-cro-audit-2026-12, not deployed)
- Audit: live crawl of 221 URLs, all clean technically (200, self-canonical, 1 H1, unique meta, valid JSON-LD, 0 broken links, 0 orphans). Keyword Planner volumes for 120 terms; city-page similarity check (social 0.47 / meta-ads 0.38 shared text; website-dev 0.17, SEO 0.19). Reports: SEO-AUDIT-REPORT.md, KEYWORD-MAPPING.md, INDIA-CITY-SEO-STRATEGY.md, LEAD-GENERATION-PLAN.md, SEO-IMPLEMENTATION-REPORT.md.
- New src/utils/leadTracking.js: GA4 whatsapp_click / phone_click / email_click / generate_lead + Meta Pixel Contact / Lead, one delegated listener (8 tests in leadTracking.test.js).
- FloatingButtons: WhatsApp message now names the page the visitor is on (from seo.json H1).
- Build ✅ 221 pages, lint ✅, tests ✅ 9/9, SEO fields identical to live.
- Pending owner: REACT_APP_GA_ID, form delivery test, approval for social-page retitle and Ahmedabad/Chennai pages.

## 10 Dec 2026 (pass 2) — new cities, social retitle, links
- New: /locations/ahmedabad, /locations/ahmedabad/website-development, /locations/ahmedabad/seo, /locations/chennai, /locations/chennai/website-development, /locations/chennai/seo (cities/ahmedabad.js, chennai.js; zone South & West India).
- 22 social city pages retitled "Social Media Marketing Agency in {City}" (URLs unchanged). Noida website page: "website designing". Hyderabad hub + meta-ads: real villa-plot case study.
- guideIndex: +47 contextual guide links (weak blogs + new cities). data-cta labels on key buttons. City counts 22 → 24.
- Build ✅ 227 pages, lint ✅, tests ✅; only intended SEO fields differ from live.

## 23 Dec 2026 — Full SEO audit and fixes (branch seo-full-fix, not deployed)
Report: seo-audit/orizovadigital.co.in-audit/ (score before fixes 81/100). Checklist and owner questions: seo-audit/SEO-PROGRESS.md.
- **Prices:** Orizova's own prices removed from pages, titles, FAQs, llms files and schema (owner rule). Market ranges and case study ad spend kept. The price field is also removed from socialPricing.js, because that file ships in the site JavaScript.
- **Schema:** ProfessionalService → Organization (no address is shown), priceRange and Offer prices removed, dates carry the India time zone, real video lengths.
- **Links:** /about link to a missing section fixed, old Google guide URL fixed, dead WIPO link removed (PortfolioDetail now handles projects without a link), more links to weak pages.
- **Titles and copy:** cut-off Meta ads city descriptions repaired, broken question on 22 social city pages fixed (socialCities.js NAMES), new titles for the social cost, video editing and WhatsApp guides, softer AI search claims.
- **Content:** proof sections on /services/digital-marketing and /services/seo (numbers from caseStudies.js), new sections in the AI video cost, WhatsApp and SEO timeline guides.
- **City pages:** post ideas for all 22 social pages (`ideas` in socialCities.js); local sections and 2 FAQs for Mumbai, Pune, Bengaluru, Ludhiana, Faridabad, Panchkula, Indirapuram (hubLocal.js). Social page overlap: median 0.51 → 0.45, max 0.55 → 0.49.
- **Speed:** three posters resized to 360×640 and 240×427. prerender.js warns if the CSS is too big to inline.
- **Cost guides (low CTR):** new titles, descriptions, opening answers and price tables on the AI video, Meta ads, social, WhatsApp and video editing guides. Every market range site-wide now links a source or was removed. WhatsApp billing rules updated from Meta's page (October 2026 changes).
- **Buyer searches:** new sections and FAQs on Chandigarh Meta ads, Hyderabad AI video and Meta ads, SEO in Indirapuram, Ahmedabad, Panchkula and Ghaziabad, and the Mohali hub. metaAdsCities.js pages accept `extraBlocks` and `answer`.
- **Note:** in ContentBlocks, `steps` inside a prose block only shows in blog articles. On city and service pages use `bullets` or a `process` block.
- **Small fixes:** hero website switcher roles, email line break on mobile, spacing in the home speed card.
- **Not changed on purpose:** home title/H1 (12 Dec decision), background page prefetch (25 Nov decision). All city pages kept.
- **Owner decisions applied:** Influencer and Email Marketing removed from services, neutral WIPO label, WhatsApp buttons with white text now #15803D. Home/Noida targeting and Google tag timing unchanged.

## 23 Dec 2026 — Weak pages and mobile speed (branch index-and-speed, not merged)
- **12 weak pages:** all return 200 with a self canonical, no noindex, a sitemap entry and full text in the raw HTML. The likely causes were few links and similar text, so both were improved.
- **/services/website-development:** rewritten around five real projects, technology choices, pre-launch checks, ownership and a handover list. Every /locations/*/website-development page now links up to it inside the main text (one sentence per city in `cities/*.js` and `cityServices.js`).
- **Links:** new text links to each of the 12 pages from related services, industries, blogs, city pages and the home page. No URL, title or H1 changed.
- **Less repeated text:** the shared project cards were removed from the website, online store and real estate website pages. New checklists and tables on the other pages. Case studies accept an optional `details` list in projects.js.
- **Speed:** no background download of every page chunk (hover, touch and focus still prefetch), small navbar logo, light hero video, split site indexes, 88 unused CSS rules removed, fewer forced layouts, Navbar/Footer/FloatingButtons hydrate separately.
- **content-visibility:** in utilities.css for sections below the first screen. Links to a #section switch it off first (html.no-cv). Full-page screenshots show these sections blank; scroll to see them.
- **CSS limit:** prerender.js warns at 180,000 characters and stops inlining at 200,000.
- **Not changed on purpose:** Google tag and Meta Pixel timing, home title/H1, WIPO has no live link.

## 26 Dec 2026 — Enquiry pages (branch enquiry-pages)
- **Hero:** Meta ads, AI video, clinic, real estate and website pages (service, city, industry) show one line, a large WhatsApp button and a call button first. Text, proof and steps live in src/data/site/offers.js; WhatsApp messages in waMessages.js.
- **Proof near the top:** real videos, websites or the verified Hyderabad case study, then WhatsApp again after the proof and after the FAQs (OfferBlocks.jsx).
- **Price:** "from ₹1,299 per ad" is back, only for AI video ads in India (aiVideo.js). offers.test.js guards this. No other Orizova prices.
- **Copy:** new FAQs, H1s on three pages, descriptions and links from related blogs and industries. No title or URL changed.

## 29 Dec 2026 — WhatsApp API pages, second round (branch whatsapp-api-launch, not deployed)
- **Service pages:** /services/whatsapp-business-api and /services/whatsapp-shopify-automation use their own page file (WhatsAppServicePage.jsx) and their own CSS chunk, which prerender.js inlines on the three WhatsApp paths only. New sections: before/after, three numbers, customer journey, stacking steps, flow builder, message cost sliders, pinned chat, sticky quote bar. Copy lives in whatsappPages.js and whatsappVisuals.js.
- **Lower visuals:** Near.jsx keeps the prerendered HTML until the section is close, then loads its code. The HTML always holds the final numbers.
- **Button and form:** "Get a Custom Quote" everywhere. Name, phone, email, store URL and monthly orders are required. The enquiry carries the source page and UTM tags.
- **Landing page:** /lp/whatsapp-api has one action only and stays noindex.
- **New guides:** whatsapp-business-api-pricing-india and whatsapp-business-app-vs-api.
- **Meta rates:** checked on 29 Dec 2026 against Meta's INR rate card (messageCost.js, whatsappApi.js). "Before GST" is our wording, Meta's page does not mention GST. Check again when Meta changes its card.
- **Services menu:** one-line descriptions now show down to a 600px window height.
- **Speed:** on the three WhatsApp paths the app script starts after the first paint (afterFirstPaint in prerender.js).
- **Plans:** /services/whatsapp-business-api#plans compares the two plans and lists the limits (whatsappPlans.js, Plans.jsx), linked from the store automation page. The numbers are the owner's own. whatsappPlans.test.js blocks prices, guarantees, refunds, "unlimited" and "24x7" there.

## 29 Dec 2026 — SEO pass on the WhatsApp pages (branch whatsapp-seo-pass, not deployed)
- **One keyword per page:** service page "WhatsApp Business API India", store page "WhatsApp automation for Shopify". New titles, descriptions, H1s and subheadings; the two new guides got keyword subheadings. Plans, prices and claims untouched.
- **WooCommerce:** the plans list only Shopify, so it is no longer a target in titles, descriptions or H1s. Body copy still mentions it, owner to confirm.
- **Tags:** twitter:url on every page. The ads page has its own canonical, breadcrumb and FAQ schema and stays noindex.
- **Speed:** the later app script now also covers the WhatsApp guides (LATE_JS in prerender.js).

## 29 Dec 2026 — Forms moved to Web3Forms
- FormSubmit was down (Cloudflare 521) all day, so every enquiry form failed. submitLead.js now sends through Web3Forms only. The access key is public by design; REACT_APP_WEB3FORMS_KEY in Vercel overrides it.
- Web3Forms refuses server and headless requests (403), so test the form from a normal browser.

## 29 Dec 2026 — India keyword expansion (branch india-keywords, deployed 29 Dec)
- **New cities:** Kolkata, Indore, Surat, Kochi, Coimbatore (hub, website development, Meta ads). Meta ads pages also for Ahmedabad and Chennai. City count 24 → 29. New zone "East & Central India".
- **New guide:** /blog/whatsapp-automation-for-business-india (posts-m.js).
- **Service pages:** Facebook/Instagram ads agency, website design company and WhatsApp automation wording added as sections and FAQs. Keyword list in INDIA-KEYWORD-PLAN.md.
