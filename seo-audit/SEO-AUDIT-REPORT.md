# Orizova Digital — SEO Audit Report

Date: 10 Dec 2026 · Branch: `seo-cro-audit-2026-12` · Site: https://orizovadigital.co.in/

How this was measured (actually run, not assumed):
- Live crawl of all 221 sitemap URLs (status, title, description, canonical, robots, H1/H2, JSON-LD, images, links).
- Fresh production build (`CI=true npm run build`) and the same crawl on the local build. The SEO fields match live exactly (0 differences).
- Live checks of redirects, www, trailing slash, 404, robots.txt, sitemap and llms.txt.
- Near-duplicate analysis of all 132 location pages (5-word shingle Jaccard, city names normalised).
- Google Ads Keyword Planner volumes (India, average monthly searches) for 120 commercial keywords. See KEYWORD-MAPPING.md.
- Live SERPs for 3 representative queries.
- Not available: Google Search Console (not connected to any tool here), GA4 (not configured), Lighthouse and real-device testing in this session (no headless browser; the Chrome extension was not connected).

## 1. Project reconnaissance

| Item | Finding |
|---|---|
| Framework | Create React App 5 (`react-scripts` 5.0.1), React 19.2, react-router-dom 7 (BrowserRouter / StaticRouter). **Not Next.js.** |
| Rendering | SPA, pre-rendered to static HTML per route by `scripts/prerender.js` (React 19 `prerenderToNodeStream`), then hydrated (`hydrateRoot`). |
| Hosting | Vercel (`vercel.json`: cleanUrls, no trailing slash, `framework: null`, 3 redirects, security + cache headers). |
| Styling / motion | Plain CSS per component, self-hosted fonts (`public/fonts`); framer-motion (LazyMotion), react-intersection-observer, react-countup. |
| Metadata | `react-helmet-async` through one component, `src/components/seo/Seo.jsx`. All titles, descriptions, H1s and lastmods live in `src/data/site/seo.json` (221 routes). |
| Sitemap / robots / llms | Regenerated on every build from `seo.json` (`build/sitemap.xml`, `robots.txt`, `llms.txt`, `llms-full.txt`). `public/sitemap.xml` is an old 16-URL copy that is overwritten at build time (harmless). |
| Canonical | Self-referencing absolute canonical on every indexable page (Seo.jsx). |
| Schema | Seo.jsx: ProfessionalService (+OfferCatalog, areaServed, sameAs), WebSite, WebPage (dateModified, speakable), BreadcrumbList. Pages add Service, FAQPage, BlogPosting, Blog, CollectionPage, ItemList, CreativeWork, AboutPage, ContactPage. |
| Analytics | Meta Pixel `1708908113527595` (lazy-loaded; PageView + SPA PageView; Lead on form). GA4 code exists but **no `REACT_APP_GA_ID` is set**, so GA4 is not live. No GTM. Search Console verified (per earlier logs). IndexNow key present. |
| Lead capture | Contact form (`src/components/sections/Contact.jsx`): Web3Forms if `REACT_APP_WEB3FORMS_KEY` is set (**not set**), otherwise FormSubmit.co (needs a one-time activation email), otherwise WhatsApp hand-off. Honeypot spam trap. WhatsApp `+91 70608 24503` everywhere via `src/data/site/contact.js` (`waLink()` for contextual messages). |
| Page templates | `src/pages/{core,services,locations,industries,blog,work}`. Data in `src/data/**`. |
| Legacy files | `src/components/*.jsx` and `src/pages/*.jsx` (root level) are old copies the app no longer imports. `cleanup-old-files.bat` removes them. They are not shipped. |

## 2. Page inventory summary (221 indexable URLs)

| Type | Count |
|---|---|
| Home | 1 |
| Services hub + service pages | 1 + 20 |
| Locations hub + city hubs | 1 + 22 |
| City × service pages | 110 (22 cities × website-development, seo, meta-ads, social-media-marketing, ai-video-production) |
| Industries hub + industry pages | 1 + 19 |
| Blog hub + articles | 1 + 32 |
| Portfolio projects / work hubs | 5 / 3 (portfolio, case-studies, creative-work) |
| Company / legal | 5 (about, contact, faq, privacy-policy, terms) |

The full per-URL table is at the end of this file (Appendix A).

## 3. Technical SEO findings

### A. Crawlability and indexability — all pass

| Check | Result |
|---|---|
| HTTP status | 221/221 return 200; unknown URL → real 404 (with noindex) |
| HTTPS / www | `http://` → 308 → https; `www.` → 308 → non-www (single hop) |
| Trailing slash | `/services/` → 308 → `/services` (consistent with canonicals) |
| Legacy redirects | `/home`, `/index.html`, old Hinglish blog URL → 301/308 |
| robots.txt | Allows all, plus named AI crawlers; sitemap declared |
| Sitemap | 221 URLs = 221 routes; every URL 200, indexable, self-canonical; lastmod present |
| Meta robots | `index, follow, max-image-preview:large` on all 221; 0 accidental noindex/nofollow |
| Canonicals | 221/221 self-referencing, absolute, non-www, no trailing slash |
| Broken internal links | 0 (all internal hrefs resolve to sitemap URLs) |
| Orphan pages | 0. Every URL is reachable through internal links. |
| Static HTML | Every URL ships full content in HTML (no JS needed to read it) |
| Indexed (Search Console, per 8 Dec work log) | 208 of 221 indexed |

### B. On-page SEO

| Check | Result |
|---|---|
| Unique titles | 221/221 unique, all ≤ 60 chars. Shortest: `/privacy-policy` (32) and `/terms` (30), which is fine for legal pages. |
| Meta descriptions | 221/221 unique, all 110–165 chars |
| H1 | Exactly one per page, all unique |
| Images | 1,091 `<img>`: 0 missing alt, 0 missing width/height |
| Thin pages (< 450 words) | `/portfolio/fps-subtitle` 287, `/terms` 299, `/portfolio/ganesh-creation` 308, `/portfolio/wipo-group` 313, `/privacy-policy` 416, `/portfolio/morphic-spaces` 445. The portfolio pages need real client results (see Lead plan). |
| Weakest contextual internal linking | Blog articles `/blog/architect-portfolio-website-tips`, `/blog/choose-web-development-company-chandigarh`, `/blog/loan-agent-lead-generation` (7 in-content links each), `/blog/real-estate-leads-meta-ads` (9), `/blog/get-more-patients-clinic-online` and `/blog/website-development-cost-chandigarh` (10). `/services/clinic-website-development` has only 8 in-content links (it is in the nav and footer). |

### C. Near-duplicate / scaled-content risk (most important content finding)

Share of identical 5-word phrases between pages of the same template (city names normalised; 1.0 = identical):

| Template (22 pages each) | Avg similarity | Most similar pair | Versus national service page |
|---|---|---|---|
| City hub `/locations/<city>` | 0.34 | Pune–Bengaluru 0.44 | — |
| `/website-development` | **0.17** | Bengaluru–Mumbai 0.27 | 0.08 |
| `/seo` | **0.19** | Bengaluru–Mumbai 0.28 | 0.11 |
| `/ai-video-production` | 0.26 | Hyderabad–Pune 0.38 | 0.12 |
| `/meta-ads` | **0.38** | Meerut–Kanpur 0.46 | 0.10 |
| `/social-media-marketing` | **0.47** | Pune–Mumbai 0.53 | 0.11 |

What this means: the website-development and SEO city pages are genuinely distinct. In the **social-media** and **Meta-ads** city pages, roughly 40–50% of the text is shared blocks (pricing table, "More for … businesses", CTA, guides) around about 300 words of local copy. That is not a doorway emergency, since Google indexed 208/221. But these pages are the weakest part of the site, and the keyword data shows they target terms with almost no search demand (Section 5 of KEYWORD-MAPPING.md). **Recommendation: do not add more pages of these two templates.** See INDIA-CITY-SEO-STRATEGY.md.

### D. Structured data

- Valid JSON on 221/221 pages; no duplicated Organization/WebSite nodes (one Seo component).
- `/services` has 20 `Service` nodes (one per listed service). Valid and acceptable.
- Organization type `ProfessionalService` has no `address`. This is correct: there is no public office, so none was invented. Add `address` only when a real public address exists (it must match the Google Business Profile).
- `sameAs` lists Instagram, LinkedIn, Facebook, Clutch and The Manifest. Add GoodFirms, YouTube and the GBP URL when they exist (`src/data/site/contact.js`).
- No fake ratings or reviews anywhere. `reviews.js` is empty, so no review schema is emitted. Correct.

### E. Performance (from code inspection and earlier Lighthouse runs in WORK-LOG.md; not re-measured today)

Already in place: pre-rendered HTML, `hydrateRoot`, main CSS inlined, route-level code splitting, self-hosted fonts with metric-matched fallbacks, lazy below-fold media, videos loaded on interaction, Meta Pixel and GA deferred until after interaction/load, explicit image dimensions. Earlier local Lighthouse (24–25 Nov): mobile 95–98, CLS 0 on most pages.

Remaining:
- Average HTML size is **~250 KB uncompressed per page**, mostly the ~200 KB inlined stylesheet. Gzip/brotli brings it to roughly 35–45 KB, which is fine. The CSS is close to the 200 KB inline limit in `prerender.js`. If it crosses that, CSS silently stops being inlined and render-blocking returns. **Watch this on future builds.**
- Earlier logs note CLS ~0.15–0.2 on `/services/instagram-management` and `/services/google-ads` on throttled phones (heading font swap). Not re-tested today.
- Re-run PageSpeed Insights on the live URLs after deploy. No field (CrUX) data was available.

### F. Local SEO

- NAP: name, phone and email are consistent (single source `contact.js`); location "Delhi NCR, India — working with clients across India". No fabricated address. Correct.
- Business hours not set (`contact.js → hours: null`). Fill this in once confirmed.
- No Google Business Profile URL on the site. GBP status is unknown and not verifiable here.
- 22 city hubs, each targeting "Digital Marketing Agency in {City}", which is the highest-volume commercial term in every city (see keyword data).

### G. Conversion and tracking findings (detail in LEAD-GENERATION-PLAN.md)

| # | Finding | Severity |
|---|---|---|
| 1 | WhatsApp and phone clicks (the main enquiry channels) were **not tracked anywhere**; only the form fired a Meta `Lead`. | **P0, fixed** |
| 2 | GA4 not live (`REACT_APP_GA_ID` unset), so organic traffic → enquiry cannot be measured. | **P0, needs your GA4 ID** |
| 3 | Form email delivery runs on the FormSubmit.co fallback (no Web3Forms key). It only works if the one-time activation email was clicked. Delivery is unverified. | **P0, needs your action / test** |
| 4 | Floating WhatsApp button (all 221 pages) always sent the same generic message. | P1, fixed (now page-aware) |
| 5 | Portfolio pages thin; no client testimonials published. | P1, needs real client input |

## 4. Prioritised issue list

| P | Issue | Affected | Evidence | Fix | Risk | Approval? | Status |
|---|---|---|---|---|---|---|---|
| P0 | No tracking of WhatsApp/phone/email clicks | All pages | No click handlers; bundle grep | `src/utils/leadTracking.js` (GA4 + Meta Pixel events) | None (no visual change) | No | **Done** |
| P0 | GA4 not live | All pages | No gtag in live HTML | Add `REACT_APP_GA_ID` in Vercel env, redeploy | None | Your GA4 property | Pending you |
| P0 | Form email delivery unverified | /contact, all forms | Live bundle uses FormSubmit.co fallback | Add Web3Forms key **or** confirm FormSubmit activation; send one test enquiry | None | Your account | Pending you |
| P1 | Generic floating WhatsApp message | 221 pages | Crawl: same `text=` everywhere | Page-aware prefilled message from page H1 | None | No | **Done** |
| P1 | Social-media city pages target "social media management in {city}" (~0–20 searches/mo) instead of "social media marketing agency in {city}" (170–1,000/mo) | 22 URLs | Keyword Planner | Retitle and re-H1 (URLs unchanged) | Low–medium: title changes on indexed pages | **Yes**: you chose "management" wording on 24 Nov | Proposed |
| P1 | Meta-ads and social-media city templates 38–47% shared text | 44 URLs | Similarity analysis | No new pages of these templates; deepen local copy where GSC shows impressions | Low | Content input | Proposed |
| P1 | 12 target cities without pages (e.g. Ahmedabad, Chennai, Coimbatore, Kolkata, Indore, Surat) | — | Keyword Planner | Stage 1: hub + website-dev + SEO pages for 2 cities only, with genuinely local copy | Medium (scaled-content risk) | **Yes** | Proposed |
| P2 | Weak in-content links to 6 older blog posts and clinic page | 7 URLs | Inlink count | Add 2–3 contextual links from related service/industry pages | Low | No | Proposed (next pass) |
| P2 | Portfolio pages thin (287–445 words) | 4 URLs | Word count | Add client results, testimonial and process with permission | None | Client data | Pending you |
| P2 | Business hours, GBP URL, YouTube/GoodFirms profiles not on site | Schema / contact | contact.js | Fill when known | None | Your data | Pending you |
| P3 | Stale `public/sitemap.xml` (16 URLs) | repo only | File | Replace or leave (overwritten at build) | None | No | Left as is |
| P3 | Legacy unused component copies in `src/` | repo only | Not imported | Run `cleanup-old-files.bat` | Deletion | **Yes** | Not done |

---

## Appendix A — Page inventory (all 221 URLs, from the 10 Dec 2026 build)

Canonical "self" = absolute self-referencing canonical; "index" = `index, follow`. "Contextual inlinks" = number of other pages linking from their main content (navbar/footer excluded).

| URL | Page type | Title (chars) | Meta desc | H1 | Canonical | Indexability | Words | Contextual inlinks | Issues |
|---|---|---|---|---|---|---|---|---|---|
| / | Home | Web Development & Digital Marketing Agency India | Orizova (58) | 154 ch | Website Development & Digital Marketing Agency in India | self | index | 2366 | 1 | — |
| /about | Company / legal | About Orizova Digital – Digital Agency in India (47) | 146 ch | About Orizova Digital — Web Development & Digital Marketing Agency | self | index | 1199 | 3 | — |
| /blog | Blog hub | Digital Marketing Blog – Website, SEO & Ads Guides (50) | 149 ch | Practical Guides on Websites, SEO & Digital Marketing | self | index | 1974 | 1 | — |
| /blog/ai-ugc-video-ads-guide | Blog article | AI UGC Video Ads: What They Are & How They Work (47) | 148 ch | AI UGC Video Ads: What They Are, How They Work and When to Use Them (2026 Guide) | self | index | 1613 | 21 | — |
| /blog/ai-video-ads-real-estate-india | Blog article | AI Video Ads for Real Estate in India (2026) (44) | 151 ch | AI Video Ads for Real Estate in India: Walkthroughs, Presenter Ads and the Rules (2026) | self | index | 1340 | 19 | — |
| /blog/ai-video-production-cost-india | Blog article | AI Video Production Cost in India (2026 Guide) (46) | 146 ch | How Much Do AI Videos Cost in India? What Decides the Price (2026) | self | index | 1591 | 21 | — |
| /blog/ai-video-vs-traditional-video-shoot | Blog article | AI Video vs Traditional Video Shoot: Which to Use? (50) | 144 ch | AI Video vs Traditional Video Shoot: Which Should Your Brand Use? | self | index | 1348 | 22 | — |
| /blog/architect-portfolio-website-tips | Blog article | Architect Portfolio Website: 12 Tips That Win Clients (53) | 144 ch | Architect & Interior Designer Portfolio Websites: 12 Tips That Win Better Clients | self | index | 1147 | 7 | few contextual inlinks (7) |
| /blog/b2b-lead-generation-manufacturers-india | Blog article | B2B Lead Generation for Manufacturers in India (46) | 144 ch | B2B Lead Generation for Manufacturers in India: Get Dealer and Bulk-Order Enquiries Online | self | index | 1390 | 18 | — |
| /blog/choose-web-development-company-chandigarh | Blog article | How to Choose a Web Development Company in Chandigarh (53) | 148 ch | How to Choose a Web Development Company in Chandigarh: 12 Checks Before You Pay | self | index | 1183 | 7 | few contextual inlinks (7) |
| /blog/doctor-clinic-website-cost-india | Blog article | Clinic & Doctor Website Cost in India (2026) (44) | 159 ch | Clinic & Doctor Website Cost in India (2026): Price Ranges by Type of Practice | self | index | 1590 | 35 | — |
| /blog/get-customers-from-instagram-local-business | Blog article | Get Customers from Instagram: Local Business Guide (50) | 149 ch | How to Get Customers from Instagram for a Local Business in India (2026) | self | index | 1208 | 23 | — |
| /blog/get-more-patients-clinic-online | Blog article | How to Get More Patients for Your Clinic Online (47) | 137 ch | How to Get More Patients for Your Clinic Online (Without Breaking Medical Ethics) | self | index | 1200 | 10 | — |
| /blog/get-recommended-by-chatgpt-google-ai | Blog article | How to Get Recommended by ChatGPT & Google AI (2026) (52) | 143 ch | How to Get Your Business Recommended by ChatGPT and Google AI Overviews (2026 Guide) | self | index | 1728 | 21 | — |
| /blog/google-ads-cost-india | Blog article | Google Ads Cost in India: How Much Budget? (2026) (49) | 146 ch | Google Ads Cost in India: How Much Budget Do You Need? (2026 Guide) | self | index | 1758 | 19 | — |
| /blog/google-business-profile-guide | Blog article | Google Business Profile Optimisation Guide (2026) (49) | 149 ch | Google Business Profile Optimisation: A Step-by-Step Guide for Local Businesses | self | index | 1349 | 42 | — |
| /blog/how-long-does-seo-take | Blog article | How Long Does SEO Take? Realistic Timeline (2026) (49) | 144 ch | How Long Does SEO Take to Show Results? A Realistic Timeline for Indian Businesses | self | index | 1938 | 32 | — |
| /blog/how-to-choose-digital-marketing-agency | Blog article | How to Choose a Digital Marketing Agency: 15 Questions (54) | 138 ch | How to Choose a Digital Marketing Agency in India: 15 Questions to Ask First | self | index | 1151 | 18 | — |
| /blog/how-to-get-a-business-website-india | Blog article | How to Get a Business Website Made in India (2026) (50) | 147 ch | How to Get a Business Website Made in India: Process, Cost and Tips (2026) | self | index | 1798 | 28 | — |
| /blog/instagram-ideas-restaurants-cafes | Blog article | 30 Instagram Content Ideas for Restaurants and Cafes (52) | 152 ch | 30 Instagram Content Ideas for Restaurants and Cafes (That Bring People In) | self | index | 1247 | 11 | — |
| /blog/loan-agent-lead-generation | Blog article | How Loan Agents & DSAs Get Quality Leads Online (47) | 142 ch | How Loan Agents and DSAs Can Get Quality Leads Online (and Stay Compliant) | self | index | 1167 | 7 | few contextual inlinks (7) |
| /blog/local-seo-checklist | Blog article | Local SEO Checklist: 25 Steps for Small Businesses (50) | 141 ch | Local SEO Checklist for Small Businesses: 25 Steps to Show Up in Your Area | self | index | 1098 | 49 | — |
| /blog/meta-ads-cost-india | Blog article | Facebook & Instagram Ads Cost in India (2026) (45) | 140 ch | Facebook & Instagram Ads Cost in India: Budget, Cost per Lead and GST (2026) | self | index | 2036 | 45 | — |
| /blog/meta-ads-vs-google-ads | Blog article | Meta Ads vs Google Ads: Which Is Better for You? (48) | 148 ch | Meta Ads vs Google Ads: Which Is Better for Your Local Business? | self | index | 1281 | 13 | — |
| /blog/real-estate-leads-meta-ads | Blog article | Real Estate Leads from Facebook Ads: Improve Quality (52) | 148 ch | Real Estate Leads from Facebook & Instagram Ads: How to Get Better-Quality Enquiries | self | index | 1241 | 9 | few contextual inlinks (9) |
| /blog/seo-cost-india | Blog article | SEO Cost in India: What Monthly Packages Include (48) | 139 ch | SEO Cost in India: What Monthly SEO Packages Should Include (2026) | self | index | 1498 | 16 | — |
| /blog/shopify-vs-woocommerce-vs-custom-website-india | Blog article | Shopify vs WooCommerce vs Custom Store India (2026) (51) | 147 ch | Shopify vs WooCommerce vs Custom Website: Which Is Best for an Online Store in India? (2026) | self | index | 1967 | 23 | — |
| /blog/social-media-marketing-cost-india | Blog article | Social Media Management Cost in India (2026) (44) | 151 ch | Social Media Management Cost in India: Packages, Prices and What They Include (2026) | self | index | 1481 | 40 | — |
| /blog/video-editing-charges-india | Blog article | Video Editing Charges in India: Reels & Ad Videos (49) | 135 ch | Video Editing Charges in India: Reels, YouTube and Ad Videos (2026 Guide) | self | index | 1428 | 17 | — |
| /blog/website-cost-in-delhi-ncr | Blog article | Website Cost in Delhi NCR (2026): A Practical Guide (51) | 149 ch | How Much Does a Website Cost in Delhi NCR? A Practical Guide for 2026 | self | index | 1368 | 22 | — |
| /blog/website-development-cost-chandigarh | Blog article | Website Development Cost in Chandigarh (2026 Guide) (51) | 150 ch | Website Development Cost in Chandigarh (2026): What You Actually Pay For | self | index | 1500 | 10 | — |
| /blog/website-development-cost-india | Blog article | Website Development Cost in India (2026) (40) | 146 ch | Website Development Cost in India (2026): What Decides the Price | self | index | 1416 | 23 | — |
| /blog/website-visitors-but-no-enquiries | Blog article | Website Visitors but No Enquiries? 15 Fixes That Work (53) | 137 ch | Website Gets Visitors but No Enquiries? 15 Fixes That Actually Work | self | index | 1150 | 29 | — |
| /blog/what-does-a-social-media-manager-do | Blog article | What Does a Social Media Manager Do? (2026 Guide) (49) | 152 ch | What Does a Social Media Manager Do? A Plain Guide for Business Owners (2026) | self | index | 1329 | 19 | — |
| /blog/whatsapp-marketing-for-business-india | Blog article | WhatsApp Marketing for Business in India (2026) (47) | 141 ch | WhatsApp Marketing for Business in India: App vs API, Costs and Rules (2026) | self | index | 1469 | 19 | — |
| /case-studies | Work hub | Case Studies – Real Ad Results | Orizova Digital (48) | 138 ch | Case Studies — Real Results, Real Numbers | self | index | 570 | 212 | — |
| /contact | Company / legal | Contact Orizova Digital – Free Website & Marketing Consult (58) | 146 ch | Contact Orizova Digital — Free Consultation | self | index | 535 | 220 | — |
| /creative-work | Work hub | Video Portfolio – Reels, Ads & AI Videos | Orizova (50) | 143 ch | Video Editing & Reels That Do the Talking | self | index | 765 | 58 | — |
| /faq | Company / legal | FAQ – Websites, SEO & Digital Marketing | Orizova (49) | 158 ch | Questions About Websites, SEO & Digital Marketing | self | index | 908 | 0 | — |
| /industries | Industries hub | Digital Marketing by Industry | Orizova Digital (47) | 153 ch | Digital Marketing by Industry | self | index | 1184 | 3 | — |
| /industries/architects | Industry | Website Design for Architects & Interior Designers (50) | 129 ch | Website Design & Marketing for Architects and Interior Designers | self | index | 871 | 34 | — |
| /industries/clinics | Industry | Digital Marketing for Clinics & Doctors | Orizova (49) | 128 ch | Digital Marketing for Clinics & Doctors in India | self | index | 1050 | 97 | — |
| /industries/dental-clinics | Industry | Digital Marketing for Dental Clinics | Orizova Digital (54) | 135 ch | Digital Marketing for Dental Clinics | self | index | 1017 | 36 | — |
| /industries/ecommerce-d2c | Industry | E-commerce & D2C Brand Marketing | Orizova Digital (50) | 138 ch | Digital Marketing for E-commerce & D2C Brands | self | index | 763 | 62 | — |
| /industries/education | Industry | Digital Marketing for Schools, Colleges & Coaching | Orizova (60) | 149 ch | Digital Marketing for Schools, Colleges & Coaching Institutes | self | index | 865 | 104 | — |
| /industries/events-weddings | Industry | Marketing for Wedding Venues & Event Businesses | Orizova (57) | 129 ch | Digital Marketing for Wedding & Event Businesses | self | index | 658 | 34 | — |
| /industries/finance-loan-agents | Industry | Digital Marketing for Loan Agents & DSAs | Orizova (50) | 143 ch | Digital Marketing for Loan Agents, DSAs & Financial Advisors | self | index | 836 | 30 | — |
| /industries/fitness-wellness | Industry | Digital Marketing for Gyms, Fitness & Wellness | Orizova (56) | 134 ch | Digital Marketing for Gyms, Fitness & Wellness | self | index | 675 | 29 | — |
| /industries/home-services | Industry | Digital Marketing for Home Services | Orizova Digital (53) | 153 ch | Digital Marketing for Home-Service Businesses | self | index | 779 | 27 | — |
| /industries/hotels-travel | Industry | Hotel, Homestay & Travel Marketing | Orizova Digital (52) | 142 ch | Digital Marketing for Hotels, Homestays & Travel | self | index | 808 | 46 | — |
| /industries/immigration-consultants | Industry | Marketing for Immigration & Study-Abroad Consultants (52) | 140 ch | Digital Marketing for Immigration & Study-Abroad Consultants | self | index | 717 | 38 | — |
| /industries/manufacturers-exporters | Industry | Digital Marketing for Manufacturers & Exporters | Orizova (57) | 139 ch | Digital Marketing for Manufacturers & Exporters | self | index | 882 | 70 | — |
| /industries/professional-services | Industry | Marketing for CAs, Consultants & Professional Firms (51) | 141 ch | Digital Marketing for CAs, Consultants & Professional Firms | self | index | 738 | 31 | — |
| /industries/real-estate | Industry | Real Estate Digital Marketing Agency | Orizova (46) | 131 ch | Real Estate Digital Marketing Agency — Leads for Builders & Brokers | self | index | 904 | 98 | — |
| /industries/restaurants-cafes | Industry | Restaurant & Cafe Digital Marketing Agency | Orizova (52) | 127 ch | Digital Marketing for Restaurants & Cafes | self | index | 875 | 88 | — |
| /industries/retail-showrooms | Industry | Marketing for Retail Stores, Showrooms & Dealers | Orizova (58) | 142 ch | Digital Marketing for Retailers, Showrooms & Dealers | self | index | 727 | 54 | — |
| /industries/salons-beauty | Industry | Digital Marketing for Salons & Beauty Studios | Orizova (55) | 139 ch | Digital Marketing for Salons & Beauty Studios | self | index | 706 | 41 | — |
| /industries/skin-hair-clinics | Industry | Marketing for Skin, Hair & Aesthetic Clinics | Orizova (54) | 149 ch | Digital Marketing for Skin, Hair & Aesthetic Clinics | self | index | 939 | 39 | — |
| /industries/startups-saas | Industry | Websites & Marketing for Startups, SaaS & IT Companies (54) | 125 ch | Digital Marketing for Startups, SaaS & IT Companies | self | index | 677 | 53 | — |
| /locations | Locations hub | Cities We Serve Across India | Orizova Digital (46) | 160 ch | Working Across India — Websites, SEO & Ads in Your City | self | index | 1085 | 64 | — |
| /locations/agra | City hub | Digital Marketing Agency in Agra | Orizova Digital (50) | 145 ch | Digital Marketing Agency in Agra | self | index | 1131 | 46 | — |
| /locations/agra/ai-video-production | City × service | AI Video Production in Agra | Orizova Digital (45) | 139 ch | AI Video Production in Agra | self | index | 917 | 28 | — |
| /locations/agra/meta-ads | City × service | Meta Ads Agency in Agra – Facebook & Instagram Ads (50) | 154 ch | Meta Ads Agency in Agra | self | index | 693 | 28 | — |
| /locations/agra/seo | City × service | SEO Company in Agra – Hotel, Travel & Local SEO (47) | 140 ch | SEO Company in Agra | self | index | 702 | 28 | — |
| /locations/agra/social-media-marketing | City × service | Social Media Management in Agra | Instagram & FB (48) | 150 ch | Social Media Management in Agra | self | index | 754 | 28 | — |
| /locations/agra/website-development | City × service | Website Development Company in Agra | Orizova (45) | 141 ch | Website Development Company in Agra | self | index | 727 | 28 | — |
| /locations/bengaluru | City hub | Digital Marketing Agency in Bengaluru | Orizova (47) | 129 ch | Digital Marketing Agency in Bengaluru | self | index | 1093 | 44 | — |
| /locations/bengaluru/ai-video-production | City × service | AI Video Production in Bengaluru for Startups (45) | 141 ch | AI Video Production in Bengaluru | self | index | 914 | 28 | — |
| /locations/bengaluru/meta-ads | City × service | Meta Ads Agency in Bengaluru – Facebook & Instagram Ads (55) | 148 ch | Meta Ads Agency in Bengaluru | self | index | 669 | 28 | — |
| /locations/bengaluru/seo | City × service | SEO Company in Bengaluru – SaaS, D2C & Local SEO (48) | 140 ch | SEO Company in Bengaluru | self | index | 710 | 28 | — |
| /locations/bengaluru/social-media-marketing | City × service | Social Media Management in Bengaluru | Instagram & FB (53) | 152 ch | Social Media Management in Bengaluru | self | index | 751 | 28 | — |
| /locations/bengaluru/website-development | City × service | Website Development Company in Bengaluru | Orizova (50) | 140 ch | Website Development Company in Bengaluru | self | index | 750 | 28 | — |
| /locations/chandigarh | City hub | Digital Marketing Agency in Chandigarh | Orizova (48) | 140 ch | Digital Marketing Agency in Chandigarh | self | index | 1182 | 46 | — |
| /locations/chandigarh/ai-video-production | City × service | AI Video Production in Chandigarh | Orizova (43) | 134 ch | AI Video Production in Chandigarh | self | index | 951 | 28 | — |
| /locations/chandigarh/meta-ads | City × service | Meta Ads Agency in Chandigarh – Facebook & Instagram Ads (56) | 154 ch | Meta Ads Agency in Chandigarh | self | index | 688 | 28 | — |
| /locations/chandigarh/seo | City × service | SEO Company in Chandigarh – Mohali & Panchkula SEO (50) | 137 ch | SEO Company in Chandigarh | self | index | 880 | 31 | — |
| /locations/chandigarh/social-media-marketing | City × service | Social Media Management in Chandigarh | Instagram & FB (54) | 158 ch | Social Media Management in Chandigarh | self | index | 746 | 28 | — |
| /locations/chandigarh/website-development | City × service | Website Development Company in Chandigarh | Orizova Digital (59) | 146 ch | Website Development Company in Chandigarh | self | index | 2625 | 33 | — |
| /locations/dehradun | City hub | Digital Marketing Agency in Dehradun | Orizova (46) | 143 ch | Digital Marketing Agency in Dehradun | self | index | 1090 | 46 | — |
| /locations/dehradun/ai-video-production | City × service | AI Video Production in Dehradun | Orizova Digital (49) | 143 ch | AI Video Production in Dehradun | self | index | 859 | 28 | — |
| /locations/dehradun/meta-ads | City × service | Meta Ads Agency in Dehradun – Facebook & Instagram Ads (54) | 153 ch | Meta Ads Agency in Dehradun | self | index | 681 | 28 | — |
| /locations/dehradun/seo | City × service | SEO Company in Dehradun – Schools, Hotels & Local (49) | 146 ch | SEO Company in Dehradun | self | index | 702 | 28 | — |
| /locations/dehradun/social-media-marketing | City × service | Social Media Management in Dehradun | Instagram & FB (52) | 155 ch | Social Media Management in Dehradun | self | index | 744 | 28 | — |
| /locations/dehradun/website-development | City × service | Website Development Company in Dehradun | Orizova (49) | 135 ch | Website Development Company in Dehradun | self | index | 686 | 28 | — |
| /locations/delhi | City hub | Digital Marketing Agency in Delhi | Orizova Digital (51) | 150 ch | Digital Marketing Agency in Delhi | self | index | 1173 | 68 | — |
| /locations/delhi/ai-video-production | City × service | AI Video Production in Delhi – UGC & Product Ads (48) | 141 ch | AI Video Production in Delhi | self | index | 1083 | 28 | — |
| /locations/delhi/meta-ads | City × service | Meta Ads Agency in Delhi – Facebook & Instagram Ads (51) | 149 ch | Meta Ads Agency in Delhi | self | index | 780 | 28 | — |
| /locations/delhi/seo | City × service | SEO Company in Delhi – Local SEO & Google Maps (46) | 135 ch | SEO Company in Delhi | self | index | 874 | 32 | — |
| /locations/delhi/social-media-marketing | City × service | Social Media Management in Delhi | Instagram & FB (49) | 158 ch | Social Media Management in Delhi | self | index | 843 | 29 | — |
| /locations/delhi/website-development | City × service | Website Designing Company in Delhi | Orizova Digital (52) | 153 ch | Website Designing Company in Delhi | self | index | 1613 | 30 | — |
| /locations/faridabad | City hub | Digital Marketing Agency in Faridabad | Orizova (47) | 141 ch | Digital Marketing Agency in Faridabad | self | index | 1096 | 68 | — |
| /locations/faridabad/ai-video-production | City × service | AI Video Production in Faridabad | Orizova Digital (50) | 140 ch | AI Video Production in Faridabad | self | index | 932 | 28 | — |
| /locations/faridabad/meta-ads | City × service | Meta Ads Agency in Faridabad – Facebook & Instagram Ads (55) | 154 ch | Meta Ads Agency in Faridabad | self | index | 681 | 28 | — |
| /locations/faridabad/seo | City × service | SEO Company in Faridabad – Industrial & Local SEO (49) | 129 ch | SEO Company in Faridabad | self | index | 702 | 28 | — |
| /locations/faridabad/social-media-marketing | City × service | Social Media Management in Faridabad | Instagram & FB (53) | 158 ch | Social Media Management in Faridabad | self | index | 754 | 28 | — |
| /locations/faridabad/website-development | City × service | Website Development Company in Faridabad | Orizova (50) | 136 ch | Website Development Company in Faridabad | self | index | 758 | 28 | — |
| /locations/ghaziabad | City hub | Digital Marketing Agency in Ghaziabad | Orizova (47) | 144 ch | Digital Marketing Agency in Ghaziabad | self | index | 1206 | 68 | — |
| /locations/ghaziabad/ai-video-production | City × service | AI Video Production in Ghaziabad | Orizova Digital (50) | 145 ch | AI Video Production in Ghaziabad | self | index | 921 | 28 | — |
| /locations/ghaziabad/meta-ads | City × service | Meta Ads Agency in Ghaziabad – Facebook & Instagram Ads (55) | 149 ch | Meta Ads Agency in Ghaziabad | self | index | 679 | 28 | — |
| /locations/ghaziabad/seo | City × service | SEO Company in Ghaziabad – Local SEO & Google Maps (50) | 145 ch | SEO Company in Ghaziabad | self | index | 910 | 32 | — |
| /locations/ghaziabad/social-media-marketing | City × service | Social Media Management in Ghaziabad | Instagram & FB (53) | 156 ch | Social Media Management in Ghaziabad | self | index | 756 | 28 | — |
| /locations/ghaziabad/website-development | City × service | Website Development Company in Ghaziabad | Orizova (50) | 153 ch | Website Development Company in Ghaziabad | self | index | 1579 | 29 | — |
| /locations/greater-noida | City hub | Digital Marketing Agency in Greater Noida | Orizova (51) | 140 ch | Digital Marketing Agency in Greater Noida | self | index | 1186 | 68 | — |
| /locations/greater-noida/ai-video-production | City × service | AI Video Production in Greater Noida | Orizova Digital (54) | 140 ch | AI Video Production in Greater Noida | self | index | 1018 | 28 | — |
| /locations/greater-noida/meta-ads | City × service | Meta Ads Agency in Greater Noida – Facebook & Instagram Ads (59) | 151 ch | Meta Ads Agency in Greater Noida | self | index | 741 | 28 | — |
| /locations/greater-noida/seo | City × service | SEO Company in Greater Noida & Noida Extension (46) | 140 ch | SEO Company in Greater Noida | self | index | 749 | 28 | — |
| /locations/greater-noida/social-media-marketing | City × service | Social Media Management in Greater Noida | Instagram & FB (57) | 152 ch | Social Media Management in Greater Noida | self | index | 820 | 28 | — |
| /locations/greater-noida/website-development | City × service | Website Development in Greater Noida | Orizova Digital (54) | 138 ch | Website Development Company in Greater Noida | self | index | 757 | 28 | — |
| /locations/gurugram | City hub | Digital Marketing Agency in Gurugram | Orizova (46) | 142 ch | Digital Marketing Agency in Gurugram | self | index | 1182 | 68 | — |
| /locations/gurugram/ai-video-production | City × service | AI Video Production in Gurugram | Orizova Digital (49) | 140 ch | AI Video Production in Gurugram | self | index | 955 | 28 | — |
| /locations/gurugram/meta-ads | City × service | Meta Ads Agency in Gurugram – Facebook & Instagram Ads (54) | 150 ch | Meta Ads Agency in Gurugram | self | index | 706 | 28 | — |
| /locations/gurugram/seo | City × service | SEO Company in Gurugram – SaaS, D2C & Local SEO (47) | 144 ch | SEO Company in Gurugram | self | index | 747 | 28 | — |
| /locations/gurugram/social-media-marketing | City × service | Social Media Management in Gurugram | Instagram & FB (52) | 157 ch | Social Media Management in Gurugram | self | index | 780 | 28 | — |
| /locations/gurugram/website-development | City × service | Website Development Company in Gurugram | Orizova (49) | 134 ch | Website Development Company in Gurugram | self | index | 768 | 28 | — |
| /locations/hyderabad | City hub | Digital Marketing Agency in Hyderabad | Orizova (47) | 141 ch | Digital Marketing Agency in Hyderabad | self | index | 1204 | 44 | — |
| /locations/hyderabad/ai-video-production | City × service | AI Video Production in Hyderabad | Orizova Digital (50) | 140 ch | AI Video Production in Hyderabad | self | index | 877 | 28 | — |
| /locations/hyderabad/meta-ads | City × service | Meta Ads Agency in Hyderabad – Facebook & Instagram Ads (55) | 150 ch | Meta Ads Agency in Hyderabad | self | index | 672 | 28 | — |
| /locations/hyderabad/seo | City × service | SEO Company in Hyderabad – B2B, SaaS & Local SEO (48) | 150 ch | SEO Company in Hyderabad | self | index | 814 | 28 | — |
| /locations/hyderabad/social-media-marketing | City × service | Social Media Management in Hyderabad | Instagram & FB (53) | 152 ch | Social Media Management in Hyderabad | self | index | 759 | 29 | — |
| /locations/hyderabad/website-development | City × service | Website Development Company in Hyderabad | Orizova (50) | 144 ch | Website Development Company in Hyderabad | self | index | 967 | 28 | — |
| /locations/indirapuram | City hub | Digital Marketing Agency in Indirapuram | Orizova (49) | 156 ch | Digital Marketing Agency in Indirapuram | self | index | 1226 | 68 | — |
| /locations/indirapuram/ai-video-production | City × service | AI Video Production in Indirapuram | Orizova Digital (52) | 146 ch | AI Video Production in Indirapuram | self | index | 965 | 28 | — |
| /locations/indirapuram/meta-ads | City × service | Meta Ads Agency in Indirapuram – Facebook & Instagram Ads (57) | 149 ch | Meta Ads Agency in Indirapuram | self | index | 708 | 28 | — |
| /locations/indirapuram/seo | City × service | SEO Company in Indirapuram – Rank in Google Maps (48) | 152 ch | SEO Company in Indirapuram | self | index | 829 | 29 | — |
| /locations/indirapuram/social-media-marketing | City × service | Social Media Management in Indirapuram | Instagram & FB (55) | 153 ch | Social Media Management in Indirapuram | self | index | 769 | 28 | — |
| /locations/indirapuram/website-development | City × service | Website Development in Indirapuram, Ghaziabad | Orizova (55) | 151 ch | Website Development Company in Indirapuram | self | index | 943 | 28 | — |
| /locations/jaipur | City hub | Digital Marketing Agency in Jaipur | Orizova Digital (52) | 131 ch | Digital Marketing Agency in Jaipur | self | index | 1189 | 47 | — |
| /locations/jaipur/ai-video-production | City × service | AI Video Production in Jaipur | Orizova Digital (47) | 143 ch | AI Video Production in Jaipur | self | index | 871 | 28 | — |
| /locations/jaipur/meta-ads | City × service | Meta Ads Agency in Jaipur – Facebook & Instagram Ads (52) | 151 ch | Meta Ads Agency in Jaipur | self | index | 678 | 28 | — |
| /locations/jaipur/seo | City × service | SEO Company in Jaipur – Local, Hotel & Export SEO (49) | 142 ch | SEO Company in Jaipur | self | index | 745 | 28 | — |
| /locations/jaipur/social-media-marketing | City × service | Social Media Management in Jaipur | Instagram & FB (50) | 156 ch | Social Media Management in Jaipur | self | index | 755 | 28 | — |
| /locations/jaipur/website-development | City × service | Website Development Company in Jaipur | Orizova (47) | 148 ch | Website Development Company in Jaipur | self | index | 859 | 28 | — |
| /locations/kanpur | City hub | Digital Marketing Agency in Kanpur | Orizova Digital (52) | 137 ch | Digital Marketing Agency in Kanpur | self | index | 1112 | 46 | — |
| /locations/kanpur/ai-video-production | City × service | AI Video Production in Kanpur | Orizova Digital (47) | 129 ch | AI Video Production in Kanpur | self | index | 865 | 28 | — |
| /locations/kanpur/meta-ads | City × service | Meta Ads Agency in Kanpur – Facebook & Instagram Ads (52) | 152 ch | Meta Ads Agency in Kanpur | self | index | 662 | 28 | — |
| /locations/kanpur/seo | City × service | SEO Company in Kanpur – Export, Product & Local SEO (51) | 142 ch | SEO Company in Kanpur | self | index | 702 | 28 | — |
| /locations/kanpur/social-media-marketing | City × service | Social Media Management in Kanpur | Instagram & FB (50) | 155 ch | Social Media Management in Kanpur | self | index | 744 | 28 | — |
| /locations/kanpur/website-development | City × service | Website Development Company in Kanpur | Orizova (47) | 139 ch | Website Development Company in Kanpur | self | index | 700 | 28 | — |
| /locations/lucknow | City hub | Digital Marketing Agency in Lucknow | Orizova Digital (53) | 150 ch | Digital Marketing Agency in Lucknow | self | index | 1317 | 68 | — |
| /locations/lucknow/ai-video-production | City × service | AI Video Production in Lucknow | Orizova Digital (48) | 144 ch | AI Video Production in Lucknow | self | index | 912 | 28 | — |
| /locations/lucknow/meta-ads | City × service | Meta Ads Agency in Lucknow – Facebook & Instagram Ads (53) | 147 ch | Meta Ads Agency in Lucknow | self | index | 689 | 28 | — |
| /locations/lucknow/seo | City × service | SEO Company in Lucknow – Local SEO & Google Maps (48) | 147 ch | SEO Company in Lucknow | self | index | 944 | 28 | — |
| /locations/lucknow/social-media-marketing | City × service | Social Media Management in Lucknow | Instagram & FB (51) | 152 ch | Social Media Management in Lucknow | self | index | 778 | 28 | — |
| /locations/lucknow/website-development | City × service | Website Development Company in Lucknow | Orizova (48) | 155 ch | Website Development Company in Lucknow | self | index | 1169 | 28 | — |
| /locations/ludhiana | City hub | Digital Marketing Agency in Ludhiana | Orizova (46) | 147 ch | Digital Marketing Agency in Ludhiana | self | index | 1086 | 46 | — |
| /locations/ludhiana/ai-video-production | City × service | AI Video Production in Ludhiana | Orizova Digital (49) | 138 ch | AI Video Production in Ludhiana | self | index | 859 | 28 | — |
| /locations/ludhiana/meta-ads | City × service | Meta Ads Agency in Ludhiana – Facebook & Instagram Ads (54) | 154 ch | Meta Ads Agency in Ludhiana | self | index | 679 | 28 | — |
| /locations/ludhiana/seo | City × service | SEO Company in Ludhiana – Product & Local SEO (45) | 127 ch | SEO Company in Ludhiana | self | index | 751 | 28 | — |
| /locations/ludhiana/social-media-marketing | City × service | Social Media Management in Ludhiana | Instagram & FB (52) | 159 ch | Social Media Management in Ludhiana | self | index | 734 | 28 | — |
| /locations/ludhiana/website-development | City × service | Website Development Company in Ludhiana | Orizova (49) | 141 ch | Website Development Company in Ludhiana | self | index | 691 | 28 | — |
| /locations/meerut | City hub | Digital Marketing Agency in Meerut | Orizova Digital (52) | 140 ch | Digital Marketing Agency in Meerut | self | index | 1218 | 68 | — |
| /locations/meerut/ai-video-production | City × service | AI Video Production in Meerut | Orizova Digital (47) | 136 ch | AI Video Production in Meerut | self | index | 922 | 28 | — |
| /locations/meerut/meta-ads | City × service | Meta Ads Agency in Meerut – Facebook & Instagram Ads (52) | 145 ch | Meta Ads Agency in Meerut | self | index | 657 | 28 | — |
| /locations/meerut/seo | City × service | SEO Company in Meerut – Product & Local SEO (43) | 148 ch | SEO Company in Meerut | self | index | 834 | 28 | — |
| /locations/meerut/social-media-marketing | City × service | Social Media Management in Meerut | Instagram & FB (50) | 157 ch | Social Media Management in Meerut | self | index | 756 | 28 | — |
| /locations/meerut/website-development | City × service | Website Development Company in Meerut | Orizova (47) | 151 ch | Website Development Company in Meerut | self | index | 923 | 28 | — |
| /locations/mohali | City hub | Digital Marketing Agency in Mohali | Orizova Digital (52) | 154 ch | Digital Marketing Agency in Mohali | self | index | 1207 | 46 | — |
| /locations/mohali/ai-video-production | City × service | AI Video Production in Mohali | Orizova Digital (47) | 128 ch | AI Video Production in Mohali | self | index | 865 | 28 | — |
| /locations/mohali/meta-ads | City × service | Meta Ads Agency in Mohali – Facebook & Instagram Ads (52) | 153 ch | Meta Ads Agency in Mohali | self | index | 683 | 28 | — |
| /locations/mohali/seo | City × service | SEO Company in Mohali – Local & IT Service SEO (46) | 137 ch | SEO Company in Mohali | self | index | 726 | 28 | — |
| /locations/mohali/social-media-marketing | City × service | Social Media Management in Mohali | Instagram & FB (50) | 153 ch | Social Media Management in Mohali | self | index | 760 | 28 | — |
| /locations/mohali/website-development | City × service | Website Development Company in Mohali | Orizova (47) | 152 ch | Website Development Company in Mohali | self | index | 890 | 28 | — |
| /locations/mumbai | City hub | Digital Marketing Agency in Mumbai | Orizova Digital (52) | 135 ch | Digital Marketing Agency in Mumbai | self | index | 1095 | 44 | — |
| /locations/mumbai/ai-video-production | City × service | AI Video Production in Mumbai – UGC & Product Ads (49) | 138 ch | AI Video Production in Mumbai | self | index | 1007 | 28 | — |
| /locations/mumbai/meta-ads | City × service | Meta Ads Agency in Mumbai – Facebook & Instagram Ads (52) | 152 ch | Meta Ads Agency in Mumbai | self | index | 684 | 28 | — |
| /locations/mumbai/seo | City × service | SEO Company in Mumbai – E-commerce & Local SEO (46) | 139 ch | SEO Company in Mumbai | self | index | 705 | 28 | — |
| /locations/mumbai/social-media-marketing | City × service | Social Media Management in Mumbai | Instagram & FB (50) | 150 ch | Social Media Management in Mumbai | self | index | 743 | 28 | — |
| /locations/mumbai/website-development | City × service | Website Development Company in Mumbai | Orizova (47) | 147 ch | Website Development Company in Mumbai | self | index | 719 | 28 | — |
| /locations/noida | City hub | Digital Marketing Agency in Noida | Orizova Digital (51) | 146 ch | Digital Marketing Agency in Noida | self | index | 1203 | 68 | — |
| /locations/noida/ai-video-production | City × service | AI Video Production in Noida – Explainers & Ads (47) | 141 ch | AI Video Production in Noida | self | index | 1027 | 28 | — |
| /locations/noida/meta-ads | City × service | Meta Ads Agency in Noida – Facebook & Instagram Ads (51) | 157 ch | Meta Ads Agency in Noida | self | index | 729 | 28 | — |
| /locations/noida/seo | City × service | SEO Company in Noida – B2B & Local SEO | Orizova (48) | 149 ch | SEO Company in Noida | self | index | 872 | 31 | — |
| /locations/noida/social-media-marketing | City × service | Social Media Management in Noida | Instagram & FB (49) | 155 ch | Social Media Management in Noida | self | index | 812 | 29 | — |
| /locations/noida/website-development | City × service | Website Development Company in Noida | Orizova Digital (54) | 152 ch | Website Development Company in Noida | self | index | 1654 | 29 | — |
| /locations/panchkula | City hub | Digital Marketing Agency in Panchkula | Orizova (47) | 146 ch | Digital Marketing Agency in Panchkula | self | index | 1114 | 45 | — |
| /locations/panchkula/ai-video-production | City × service | AI Video Production in Panchkula | Orizova Digital (50) | 132 ch | AI Video Production in Panchkula | self | index | 829 | 28 | — |
| /locations/panchkula/meta-ads | City × service | Meta Ads Agency in Panchkula – Facebook & Instagram Ads (55) | 155 ch | Meta Ads Agency in Panchkula | self | index | 636 | 28 | — |
| /locations/panchkula/seo | City × service | SEO Company in Panchkula – Local SEO & Google Maps (50) | 145 ch | SEO Company in Panchkula | self | index | 726 | 28 | — |
| /locations/panchkula/social-media-marketing | City × service | Social Media Management in Panchkula | Instagram & FB (53) | 147 ch | Social Media Management in Panchkula | self | index | 731 | 28 | — |
| /locations/panchkula/website-development | City × service | Website Development Company in Panchkula | Orizova (50) | 145 ch | Website Development Company in Panchkula | self | index | 704 | 28 | — |
| /locations/pune | City hub | Digital Marketing Agency in Pune | Orizova Digital (50) | 123 ch | Digital Marketing Agency in Pune | self | index | 1067 | 44 | — |
| /locations/pune/ai-video-production | City × service | AI Video Production in Pune | Orizova Digital (45) | 143 ch | AI Video Production in Pune | self | index | 834 | 28 | — |
| /locations/pune/meta-ads | City × service | Meta Ads Agency in Pune – Facebook & Instagram Ads (50) | 148 ch | Meta Ads Agency in Pune | self | index | 647 | 28 | — |
| /locations/pune/seo | City × service | SEO Company in Pune – B2B, Education & Local SEO (48) | 142 ch | SEO Company in Pune | self | index | 710 | 28 | — |
| /locations/pune/social-media-marketing | City × service | Social Media Management in Pune | Instagram & FB (48) | 152 ch | Social Media Management in Pune | self | index | 748 | 28 | — |
| /locations/pune/website-development | City × service | Website Development Company in Pune | Orizova (45) | 141 ch | Website Development Company in Pune | self | index | 721 | 28 | — |
| /locations/varanasi | City hub | Digital Marketing Agency in Varanasi | Orizova Digital (54) | 159 ch | Digital Marketing Agency in Varanasi | self | index | 1125 | 45 | — |
| /locations/varanasi/ai-video-production | City × service | AI Video Production in Varanasi | Orizova Digital (49) | 136 ch | AI Video Production in Varanasi | self | index | 884 | 28 | — |
| /locations/varanasi/meta-ads | City × service | Meta Ads Agency in Varanasi – Facebook & Instagram Ads (54) | 151 ch | Meta Ads Agency in Varanasi | self | index | 680 | 28 | — |
| /locations/varanasi/seo | City × service | SEO Company in Varanasi – Local SEO & Google Maps (49) | 148 ch | SEO Company in Varanasi | self | index | 839 | 28 | — |
| /locations/varanasi/social-media-marketing | City × service | Social Media Management in Varanasi | Instagram & FB (52) | 153 ch | Social Media Management in Varanasi | self | index | 752 | 28 | — |
| /locations/varanasi/website-development | City × service | Website Development Company in Varanasi | Orizova Digital (57) | 152 ch | Website Development Company in Varanasi | self | index | 1541 | 28 | — |
| /portfolio | Work hub | Website Development Portfolio | Orizova Digital (47) | 151 ch | Website Development Portfolio — Projects That Speak | self | index | 558 | 9 | — |
| /portfolio/fps-subtitle | Portfolio project | FPS Subtitle – Localisation Studio Website | Orizova (52) | 154 ch | FPS Subtitle — Localisation Studio Website Case Study | self | index | 287 | 36 | thin (287 words) |
| /portfolio/ganesh-creation | Portfolio project | Ganesh Creation – Photography Portfolio Website (47) | 154 ch | Ganesh Creation — Photography Portfolio Website Case Study | self | index | 308 | 37 | thin (308 words) |
| /portfolio/morphic-spaces | Portfolio project | Morphic Spaces – Chandigarh Architecture Studio Website (55) | 127 ch | Morphic Spaces — Architecture Studio Website Case Study | self | index | 445 | 37 | thin (445 words) |
| /portfolio/orizova-digital | Portfolio project | Orizova Digital Website – SEO & PageSpeed Case Study (52) | 139 ch | Orizova Digital — Our Own Website SEO Case Study | self | index | 520 | 37 | — |
| /portfolio/wipo-group | Portfolio project | WIPO Group Website – Investment Portal | Orizova (48) | 149 ch | WIPO Group — Investment Portal Website Case Study | self | index | 313 | 35 | thin (313 words) |
| /privacy-policy | Company / legal | Privacy Policy | Orizova Digital (32) | 141 ch | Privacy Policy | self | index | 416 | 1 | thin (416 words); short title |
| /services | Services hub | Web Development, SEO & Marketing Services | Orizova (51) | 138 ch | Web Development, SEO & Digital Marketing Services | self | index | 1493 | 3 | — |
| /services/ai-avatar-videos | Service | AI Avatar & Spokesperson Videos in India | Orizova (50) | 145 ch | AI Avatar Videos — Presenter Videos in Any Language | self | index | 1265 | 16 | — |
| /services/ai-product-videos | Service | AI Product Videos from Photos | Orizova Digital (47) | 146 ch | AI Product Videos — From Your Product Photos | self | index | 1180 | 22 | — |
| /services/ai-search-optimization | Service | AI Search Optimization (AEO & GEO) Services | Orizova (53) | 143 ch | AI Search Optimization — Get Recommended in AI Answers | self | index | 1500 | 39 | — |
| /services/ai-ugc-videos | Service | AI UGC Video Ads for Brands in India | Orizova (46) | 144 ch | AI UGC Video Ads — Creator-Style Ads Made with AI | self | index | 1327 | 24 | — |
| /services/ai-video-production | Service | AI Video Production Company in India | Orizova (46) | 146 ch | AI Video Production — UGC Ads, Product & Avatar Videos | self | index | 1749 | 38 | — |
| /services/app-development | Service | Mobile App Development Company in India | Orizova (49) | 135 ch | Mobile App Development Company — Android, iOS & Cross-Platform | self | index | 944 | 34 | — |
| /services/branding-designing | Service | Branding & Logo Design Agency in India | Orizova (48) | 149 ch | Branding & Logo Design Agency — Identity That Builds Trust | self | index | 886 | 35 | — |
| /services/clinic-website-development | Service | Clinic & Doctor Website Development in India | Orizova (54) | 153 ch | Website Development for Doctors & Clinics — Websites That Bring Appointments | self | index | 1883 | 8 | — |
| /services/digital-marketing | Service | Digital Marketing Services in India | Orizova (45) | 135 ch | Digital Marketing Services — Leads, Not Just Likes | self | index | 1058 | 36 | — |
| /services/ecommerce-solutions | Service | E-commerce Website Development – Shopify & WooCommerce (54) | 145 ch | E-commerce Website Development — Shopify, WooCommerce & Custom | self | index | 1069 | 41 | — |
| /services/facebook-page-management | Service | Facebook Page Management Services | Orizova Digital (51) | 151 ch | Facebook Page Management — Posts, Reviews & Replies Handled | self | index | 1109 | 33 | — |
| /services/google-ads | Service | Google Ads Agency in India | PPC Management – Orizova (53) | 154 ch | Google Ads Agency — Search, Maps & YouTube Campaigns | self | index | 1063 | 75 | — |
| /services/instagram-management | Service | Instagram Management Services for Business | Orizova (52) | 145 ch | Instagram Management Services — Reels, Posts & Stories Done for You | self | index | 1351 | 33 | — |
| /services/linkedin-management | Service | LinkedIn Management Services for Founders & B2B | Orizova (57) | 147 ch | LinkedIn Management for Founders, Consultants & B2B Companies | self | index | 996 | 33 | — |
| /services/local-seo | Service | Local SEO Services – Rank on Google Maps | Orizova (50) | 148 ch | Local SEO Services — Rank on Google Maps in Your City | self | index | 981 | 61 | — |
| /services/meta-ads | Service | Meta Ads Agency in India – Facebook & Instagram Ads (51) | 158 ch | Meta Ads Agency — Facebook & Instagram Ads That Bring Enquiries | self | index | 1298 | 83 | — |
| /services/seo | Service | SEO Services in India | SEO Company – Orizova Digital (53) | 128 ch | SEO Services — Rank for the Searches That Bring Customers | self | index | 1013 | 53 | — |
| /services/social-media-marketing | Service | Social Media Management Services in India | Orizova (51) | 141 ch | Social Media Management Services — Instagram, Facebook & LinkedIn | self | index | 1915 | 57 | — |
| /services/video-editing | Service | Video Editing Services in India – Reels, Ads & Films (52) | 156 ch | Video Editing Services — Reels, Ads & Brand Films | self | index | 963 | 48 | — |
| /services/website-development | Service | Website Development Company in India | Orizova Digital (54) | 152 ch | Website Development Company — Websites That Bring Enquiries | self | index | 1989 | 60 | — |
| /terms | Company / legal | Terms of Use | Orizova Digital (30) | 144 ch | Terms of Use | self | index | 299 | 0 | thin (299 words); short title |
