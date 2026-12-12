# Orizova Digital: Conversion + SEO Audit (Phase 0 & 1)

Branch: `seo-industry-pages` · Date: 12 Dec 2026 · Scope: read-only audit, **no site files changed**.

---

## TL;DR

1. **Technical SEO is already in good shape.** All 227 pages have one H1, a title of 60 characters or less, a description of 120–160 characters, a canonical, OG tags and JSON-LD, and they are all in an auto-generated sitemap. There are 0 broken internal links. More technical SEO won't produce enquiries.
2. **Pages for all 5 target industries already exist** (`/industries/clinics`, `/real-estate`, `/architects`, `/education`, `/ecommerce-d2c`). They are 650–1,000 words, written for "across India", and have no Noida/NCR focus. Creating the new URLs from the brief *as well* would put two pages on the site competing for the same keyword. **You need to make a URL decision (see §E).**
3. **The likely reasons for "traffic but no enquiries", in order:**
   1. **Form delivery may be failing silently.** No Web3Forms key is in the repo, so the form falls back to FormSubmit, which drops every enquiry until a one-time activation email has been clicked. This needs checking today.
   2. **Most traffic goes to informational pages.** 33 blog posts, mostly India-wide "cost of…" and "how to…" guides, plus 139 city pages for cities far from Noida.
   3. **The offer is generic:** 20 services × 19 industries × 24 cities. Nothing says "we are *the* agency for X in Noida".
   4. **There's no low-friction offer.** The CTAs say "Get Free Consultation", "Start Your Project" and "Talk To Us" in different places, the header button says "Call Us", and no free audit is offered anywhere.
   5. **There is almost no trust proof.** There are no reviews, no client names, no founder, no address and no founding year. The review and client sections are hidden because they're empty.

---

## Phase 0: The project

| Item | Finding |
|---|---|
| Stack | React 19 SPA (Create React App / `react-scripts 5`) + React Router 7, pre-rendered to static HTML at build time by `scripts/prerender.js`. Hosted on Vercel (`vercel.json`, `cleanUrls`, **no trailing slash**). |
| Run / build | `npm start` (dev), `npm run build` (CRA build + prerender). **Build passes**: 227 pages + 404, sitemap, robots, llms.txt. The only output is a harmless Node `fs.F_OK` deprecation warning. |
| Routing | `src/App.js`, one route per pattern. `/industries/:slug` → `src/pages/industries/IndustryPage.jsx` (one shared template). |
| Content | All copy lives in `src/data/**`. Industry copy is in `src/data/industries/industries.js` (clinics, architects, real estate, restaurants, finance) and `src/data/industries/more/*.js` (the other 14). Nav/footer index: `src/data/site/siteIndex.js`. |
| Meta tags | `src/data/site/seo.json` (title, description, H1, lastmod per route), rendered by `src/components/seo/Seo.jsx` (react-helmet-async). |
| Schema | `Seo.jsx` adds `ProfessionalService` (org, phone, areaServed, OfferCatalog), `WebSite`, `WebPage`, `BreadcrumbList`, plus per-page `Service`, `FAQPage`, `CollectionPage`/`ItemList`. **No `PostalAddress`/`geo`** (there's a TODO comment because there's no public address). |
| sitemap / robots | Both regenerated on every build from `seo.json` (`build/sitemap.xml`, 227 URLs with lastmod). `public/sitemap.xml` is a stale 16-URL copy that the build overwrites, so it's harmless. robots.txt allows everything, including AI crawlers. |
| Forms | `src/components/sections/Contact.jsx` (only on `/contact`). It uses Web3Forms if `REACT_APP_WEB3FORMS_KEY` is set, otherwise FormSubmit.co, and falls back to opening WhatsApp. Lead events go to GA4 and the Meta Pixel (`src/utils/leadTracking.js`). |
| WhatsApp | `src/components/layout/FloatingButtons.jsx`. A floating button sits on every page (mobile + desktop) with a **context-aware prefilled message** per page, plus a greeting bubble after scrolling. Instagram button above it. |
| Existing audits | `seo-audit/` already holds earlier reports (`FINAL-AUDIT-REPORT.md`, `LEAD-GENERATION-PLAN.md`, …) that flagged the same form-key issue. It has **not been fixed yet**. |
| Dead code | `src/components/*.jsx` and `src/pages/*.jsx` at the top level are old copies, not imported by `App.js`. They do no harm, but they're confusing. Leave them for now. |

---

## A) Why visitors are not converting

### A1. Primary CTA, above the fold
| Where | What's there | Problem |
|---|---|---|
| Header (all pages) | "📞 Call Us" (`tel:`) | Many business owners won't cold-call. There's no form/audit CTA in the header. |
| Home hero | "Get Free Consultation" → `/contact` + WhatsApp ghost button | OK, but a "consultation" sounds like a sales call. |
| Page banners | "Free consultation" | Same. |
| CtaBand texts | "Get Free Consultation", "Start Your Project", "Talk To Us", "Get a Free Consultation" | The wording isn't consistent. |
| Industry pages | `CtaButtons` + CtaBand → `/contact` | **There's no form on the page.** Every visitor has to click away to `/contact` and face a 7-field form. |

**Fix:** use one offer everywhere, "**Get Free Audit**" (Free Website & Google Visibility Audit), with a short form placed inline on key pages.

### A2. Contact options
- **WhatsApp:** ✅ sticky on mobile + desktop, prefilled per page (54px desktop / 46px mobile, which is fine as a tap target). The prefilled message says "discuss my project". For the audit offer it should say "free audit".
- **tel: link:** ✅ in the header, contact page and footer.
- **Form:** ⚠️ **delivery is unverified.** `.env`/`.env.production` contain no `REACT_APP_WEB3FORMS_KEY`, so on the live site the form posts to `formsubmit.co/ajax/orizovadigital@gmail.com`. FormSubmit **holds all submissions until someone clicks the activation email** sent on the first submit. If that email was never clicked (or went to spam), **every form enquiry since launch has been lost**, while the visitor still sees "Thank you". This is the single highest-impact item and it costs nothing to check. (The key might be set in the Vercel dashboard instead. That can't be seen from the repo.)
- **Thank-you state:** ✅ an inline message plus an optional "send on WhatsApp too". There's no thank-you URL, so you can't build a GA4/Google Ads conversion from a page view. The `generate_lead` event exists, though.
- **Form length:** 7 fields, and a free-text "About your business" box is required. That's too long for a cold visitor. The audit form should have about 5 fields, with only name and WhatsApp required.

### A3. Is the offer clear in 5 seconds?
The home H1 is "Website Development & Digital Marketing Agency **in India**". It says *what* you do but not *who you help* or *what result* they get. The nav lists 20 services, 19 industries and 24 cities. To a clinic owner in Noida it reads as "a general agency somewhere in India". **Not clear.**

### A4. Trust signals
| Signal | Status |
|---|---|
| Portfolio | ✅ 4 real projects (`/portfolio`) |
| Case studies | ✅ `/case-studies` has real Meta Ads Manager numbers (Nov 2026). It's small but genuine. **Link it from the industry pages.** |
| Client reviews | ❌ `src/data/site/reviews.js` is empty, so the section is hidden |
| Client names / logos | ❌ `clientNames` is empty |
| Google rating | ❌ `googleRating = null`. No Google Business Profile link either. |
| Founder / team | ❌ `facts.founders = []`. No face behind the business. |
| Founding year | ❌ `facts.founded = null` |
| Address in Noida | ❌ Only "Delhi NCR, India". No street address, map or GBP. |
| GST / registration | ❌ Not shown |
| Process section | ✅ On home, services and industry pages |
| FAQ | ✅ On most pages + `/faq` |
| Clutch / The Manifest profiles | ✅ In `sameAs` (schema only, not visible) |

**Biggest gaps:** a real person (founder photo + name), real reviews, a Noida address or GBP, and a GST number. None of these can be written by me. They have to come from you.

### A5. Lead magnet
❌ None. There's no free audit, checklist or price list. The brief's "Free Website & Google Visibility Audit" is a good fit.

### A6. Mobile UX
- Floating WhatsApp: ✅. The header CTA is hidden behind the burger on mobile, so on mobile the only sticky action is WhatsApp. That's acceptable, but adding an audit CTA in the mobile menu would help.
- Font sizes and tap targets: there's nothing obviously wrong in the CSS. **I haven't checked it visually yet.** I'll check mobile in the final checks after the changes.

### A7. Page speed basics
| Item | Finding |
|---|---|
| Images | ✅ WebP throughout `src/assets`, nothing large over 150 KB as PNG/JPG, logo has width/height + `fetchPriority` |
| Fonts | ✅ Self-hosted (`public/fonts`), cached for 1 year |
| Code splitting | ✅ Every page is lazy-loaded, with prefetch on hover |
| Main JS bundle | ⚠️ `main.js` is **548 KB** raw (~150 KB gzipped, estimated). One known cause: `seo.json` (227 routes, about 2,000 lines) is imported by `FloatingButtons.jsx` and `Seo.jsx`, so it ships to every visitor. framer-motion also adds weight. Medium priority. Fix later by building a small path→H1 map at build time. |
| CSS | 164 KB raw main CSS. Acceptable for now. |
| Third-party | GA4 + Meta Pixel (pixel lazy-loaded) ✅ |

---

## B) Technical SEO

| Check | Result |
|---|---|
| Title tags | ✅ All 227 are 60 characters or less, with no duplicates |
| Meta descriptions | ✅ All are 120–160 characters |
| H1 | ✅ Exactly one per page (checked in the built HTML) |
| Heading hierarchy | ✅ H2 sections via `ContentBlocks` |
| Image alt text | ✅ 0 `<img>` without alt in the sampled pages |
| Canonical | ✅ On every page, no trailing slash, matches the Vercel config |
| Open Graph | ✅ type, locale, title, description, url, image |
| sitemap.xml | ✅ Auto-generated, 227 URLs, lastmod |
| robots.txt | ✅ Allows everything, sitemap referenced |
| Broken internal links | ✅ **0** (scanned every `href` in all 227 built pages) |
| Duplicate content | ⚠️ **Risk area: 139 `/locations/*` pages** (24 cities × several services, median ~830 words including nav/footer). Each has local copy, but Google can treat this many city × service pages as doorway pages, and they spread a young domain's authority thin. Don't delete anything now. After 3 months of data, review pages with 0 impressions in Search Console. |
| URL structure | ✅ Clean and consistent |
| Internal linking | ✅ Strong: services ↔ industries ↔ cities ↔ guides (`serviceIndustries`, `guideIndex`) |
| **Schema: Organization / LocalBusiness** | ⚠️ `ProfessionalService` exists, but there's **no `address`/`geo`/`openingHours`**. Without an address Google can't tie the site to Noida. Add a `PostalAddress` **only if you have a real address** that matches your Google Business Profile. |
| Schema: Service | ✅ On industry/service pages. ⚠️ Industry pages use `areaServed: India`, which should become Noida + Delhi NCR cities for the 5 target pages. |
| Schema: FAQPage | ✅ Wherever FAQs exist |
| Schema: BreadcrumbList | ✅ On inner pages |

**Content accuracy issue:** the clinics page (`industries.js`) refers to the old "NMC professional conduct rules". It says before/after photos are fine "where allowed" and that reviews can be requested. The **NMC Guidelines on Ethical Advertising and Public Communication (notified and in force from 6 Oct 2026)** are stricter. They cover websites, social media, WhatsApp and AI-generated content, and they restrict testimonials, before/after images, paid or fake reviews and cure claims. That copy needs rewriting. The dental and skin-hair pages need the same check.

---

## C) Content intent

### C1. Existing pages, classified
**Commercial / buyer intent (27 pages that can convert):** home, `/services` + 20 service pages, `/industries` + 19 industry pages, `/contact`, `/case-studies`, `/portfolio`.
**Local commercial (139):** `/locations/*`. Only the **Delhi NCR ones** (Noida, Greater Noida, Ghaziabad, Indirapuram, Delhi, Gurugram, Faridabad) match where you can meet clients. The other 17 cities bring traffic that's less likely to buy.

**Blog (33 posts):**

| Intent | Posts |
|---|---|
| **Informational (learners, students, DIY)**. Likely the bulk of the 8,000 impressions. | what-does-a-social-media-manager-do, ai-ugc-video-ads-guide, ai-video-vs-traditional-video-shoot, how-long-does-seo-take, get-recommended-by-chatgpt-google-ai, google-business-profile-guide, local-seo-checklist, instagram-ideas-restaurants-cafes, get-customers-from-instagram-local-business, whatsapp-marketing-for-business-india, meta-ads-vs-google-ads |
| **Price research (mid-funnel: buyers comparing, but India-wide)** | website-development-cost-india, website-cost-in-delhi-ncr ★, website-development-cost-chandigarh, doctor-clinic-website-cost-india ★, seo-cost-india, meta-ads-cost-india, google-ads-cost-india, social-media-marketing-cost-india, video-editing-charges-india, ai-video-production-cost-india |
| **Buyer-ready (choosing or hiring someone)** | how-to-choose-digital-marketing-agency, choose-web-development-company-chandigarh, how-to-get-a-business-website-india, website-visitors-but-no-enquiries, shopify-vs-woocommerce-vs-custom-website-india ★ |
| **Industry problem posts (good bridges to industry pages)** | get-more-patients-clinic-online ★, real-estate-leads-meta-ads ★, architect-portfolio-website-tips ★, ai-video-ads-real-estate-india ★, loan-agent-lead-generation, b2b-lead-generation-manufacturers-india |

★ = should link prominently (in the intro + in an end CTA box, not only in "related") to one of the 5 industry pages.

### C2. Existing pages to update for buyer keywords
| Page | Change |
|---|---|
| `/` home | Add a "Who we help" strip near the top with the 5 industries and "Get Free Audit". Change the H1 to name Noida/Delhi NCR (e.g. "Digital Marketing Agency in Noida for Clinics, Real Estate, Coaching, Interiors & D2C"). **Your call.** It changes the site from India-wide to NCR-first positioning. |
| `/locations/noida` + `/locations/noida/*` | Add an "Industries we specialise in" block that links to the 5 pages |
| `/services/clinic-website-development` | Link to the doctors page; check NMC wording |
| `/services/meta-ads`, `/services/local-seo`, `/services/website-development`, `/services/ecommerce-solutions`, `/services/social-media-marketing` | Already link to industries through `serviceIndustries`. Put the 5 target industries first. |
| The ★ blog posts above | Add an in-text link + an audit CTA box pointing to the matching industry page |

---

## D) Prioritised fix list

| # | Issue | Impact | Effort | File(s) | Proposed fix |
|---|---|---|---|---|---|
| 1 | Form delivery unverified (no Web3Forms key, so FormSubmit may never have been activated) | **High** | 10 min (**you**) | Vercel env / Gmail | Get a free Web3Forms key → add `REACT_APP_WEB3FORMS_KEY` in Vercel → redeploy → send a test enquiry. Meanwhile, search Gmail and spam for "FormSubmit". |
| 2 | No lead magnet; CTAs inconsistent; header CTA is "Call Us" only | **High** | M | `Navbar.jsx`, `CtaBand.jsx`, `ContentBlocks.jsx` (`CtaButtons`), `PageBanner.jsx`, `Home.jsx`, `Hero.jsx`, `FloatingButtons.jsx` | Change everything to "Get Free Audit". Header: keep the phone icon and add a "Get Free Audit" button. WhatsApp message: "Hi Orizova, I want a free audit for my business". |
| 3 | No short form on landing pages | **High** | M | New `src/components/common/AuditForm.jsx` reusing the Contact.jsx sending logic (shared helper) | Fields: Name, Business name, Industry (dropdown with your 6 values), City, WhatsApp number, Website URL (optional). On industry pages, the home page and `/contact` (`#audit`). |
| 4 | 5 target industry pages are thin, India-wide and not NCR buyer-focused | **High** | L | `src/data/industries/*`, `IndustryPage.jsx`, `seo.json`, `siteIndex.js`, `answers.js` | Rewrite to the brief's 9-section template, 1,200–1,800 unique words each, Noida/NCR primary keyword (see §E for URLs) |
| 5 | Trust proof missing | **High** | (**you**) | `reviews.js`, `facts.js`, `contact.js` | Founder name + photo, founding year, GST, real reviews (ask 3–5 past clients for a Google review), client names with permission |
| 6 | Outdated NMC wording on the clinics pages | **High** (risk) | S | `industries.js`, `more/dental-clinics.js`, `more/skin-hair-clinics.js`, `services/clinicWebsitePage.js` | Rewrite to match the 6 Oct 2026 NMC guidelines; no before/after, no testimonials, no guarantees |
| 7 | No address in schema / site; not tied to Noida | Med–High | S once you give the address | `contact.js`, `facts.js`, `Seo.jsx` | Add `PostalAddress` + `geo` (only with a real address that matches your GBP). Add the GBP link to `sameAs`. |
| 8 | Industries hub doesn't push the 5 focus industries | Med | S | `IndustriesPage.jsx`, `seo.json` | New H1 "Industries We Help Grow in Noida & Delhi NCR", the 5 as large cards on top, the other 14 kept below as "Other industries" (don't delete live pages) |
| 9 | Blog → industry-page links weak | Med | S | `src/data/blog/posts-*.js` | Add in-text links + a CTA box on the ★ posts |
| 10 | Industry `Service` schema says areaServed India | Med | S | `IndustryPage.jsx` | Noida, Greater Noida, Delhi, Ghaziabad, Gurugram + Delhi NCR |
| 11 | No thank-you URL for ad conversion tracking | Med | S | Audit form | Optional `/thank-you` page (noindex). **Ask first**, because it adds a route. |
| 12 | `seo.json` shipped in the main bundle (548 KB main.js) | Med | M | `FloatingButtons.jsx`, `Seo.jsx`, `prerender.js` | Generate a small path→H1 map, or move the lookup into the page chunks. Do it after the content work. |
| 13 | 139 city pages: possible doorway / thin signal | Med (long-term) | — | `src/data/locations` | Don't touch now. Review in March 2027 with Search Console data; noindex or merge pages with no impressions. |
| 14 | Stale `public/sitemap.xml` (16 URLs) | Low | XS | `public/sitemap.xml` | Overwritten at build, so it's cosmetic only. Refresh it so the repo copy isn't misleading. |
| 15 | Legacy duplicate components/pages | Low | S | `src/components/*.jsx`, `src/pages/*.jsx` (top level) | Delete later in a separate cleanup commit |

---

## E) Decisions I need from you before Phase 2

**1. URLs for the 5 industry pages.** Pages for all 5 already exist. Options:

| Option | What happens | Recommendation |
|---|---|---|
| **A. Upgrade in place** | Keep `/industries/clinics`, `/real-estate`, `/education`, `/architects`, `/ecommerce-d2c`. Rewrite the content to the new template + Noida keywords. | ✅ **Recommended.** Keeps any existing indexing and links. No redirects, no duplicate pages. The keyword works through the title/H1/content, not the slug. |
| B. New URLs + 301 | Create the brief's slugs (`/industries/doctors-clinics-marketing` …) and 301-redirect the old ones in `vercel.json`. | OK too. The slugs read slightly better, but rankings dip for a few weeks while Google processes the redirects. |
| C. New URLs alongside old | Both stay live | ❌ The two pages would compete with each other (keyword cannibalisation). |

**2. Positioning.** The site currently says "agency in India" everywhere, and the README rule says main pages are India-wide. Making the 5 industry pages Noida/NCR-first is fine. Do you also want the **home H1/hero** changed to NCR-first, or keep it India-wide and only add a "Who we help" strip?

**3. Industries hub.** I plan to keep the other 14 industry pages live and list them under the 5 featured ones. The brief's "More industries coming soon" doesn't fit, because those pages already exist. Note: all 5 roadmap industries (salons, weddings, restaurants, CA/professional, gyms) **also already have pages**. `INDUSTRY-ROADMAP.md` will therefore be an "upgrade these to the new template" plan, not a "create" plan. OK?

**4. Facts only you can give** (otherwise they stay as `[ADD …]` placeholders): office address in Noida (if public), founder name/photo, founding year, GST number, Google Business Profile link, prices for Starter/Growth/Full Growth, and any real reviews or case studies per industry.

**5. Optional additions that need your OK:** a `/thank-you` route (no new dependency). **No new npm packages are needed for any of this.**

---

*No site code has been changed. This report is the only new file. Waiting for approval before starting Phase 2.*
