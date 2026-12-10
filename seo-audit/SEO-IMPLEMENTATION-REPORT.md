# SEO / CRO Implementation Report

Date: 10 Dec 2026 · Branch: `seo-cro-audit-2026-12` (from `main` @ d768d69, which was clean) · **Not deployed.**

## 0. Pass 2 (same day, owner said "do whatever is best")

| File | Change | Reason |
|---|---|---|
| `src/data/locations/cities/ahmedabad.js`, `chennai.js` | **New**: hub + website-development + SEO for each (6 URLs), original local copy (areas, industries, languages, export/B2B angle), FAQs, quick answers. No office, client or result claimed. | Biggest verified gaps (Ahmedabad DM 8,100/mo, Chennai DM 6,600/mo, SEO 3,600 each) |
| `src/data/locations/cities/index.js`, `scripts/sync-pages.js` (zone) → `npm run sync-pages` → `seo.json`, `siteIndex.js` | Registered both cities | README process |
| `src/data/site/seo.json`, `src/data/locations/socialCities.js` | 22 social city pages: title/H1/label "Social Media Marketing Agency in {City}" (descriptions keep "social media management"). URLs unchanged. lastmod 2026-12-10 | Searched wording (Noida 390/mo vs ~0 for "management") |
| `src/data/locations/cityServices.js`, `seo.json` | Noida website page: H2 + description now include "website designing" | "website designing company in noida" 1,900/mo |
| `src/data/locations/cities/hyderabad.js`, `metaAdsCities.js` | Real villa-plot case study (39 enquiries / 6 days / ₹2,626.75) on /locations/hyderabad and /locations/hyderabad/meta-ads, linked to /case-studies | Only city with published proof |
| `src/data/site/siteIndex.js` (guideIndex) | 5 weakest blog posts + new city pages added to related pages' "Helpful guides" lists (47 new contextual links) | Internal linking |
| `PageBanner.jsx`, `ContentBlocks.jsx`, `Hero.jsx` | `data-cta` labels (page_hero, cta_band, pricing_plan, faq, video_samples, home_hero) — attribute only | Clean GA4 link_location |
| `locations/answers.js`, `site/faqs.js`, `site/facts.js` | "22 cities" → 24, Ahmedabad + Chennai named | Accuracy |

Pass 2 validation: lint ✅ · CI build ✅ **227 pages / sitemap 227** · tests 9/9 ✅ · crawl of 227: all 200, 1 H1, unique titles/descriptions (≤60 / 110–165), valid JSON-LD, 0 broken links · vs live: only the 22 social titles/H1s and 1 Noida description changed · new pages 701–1,259 words, similarity to other cities in line with existing pages (website 0.17–0.19, SEO 0.20–0.22, hub 0.32–0.34).

## 1. Files changed (pass 1)

| File | Change | Reason |
|---|---|---|
| `src/utils/leadTracking.js` | **New.** One document-level click listener that sends GA4 `whatsapp_click` / `phone_click` / `email_click` and Meta Pixel `Contact`; `trackFormLead()` sends GA4 `generate_lead` + Pixel `Lead`; `pageType()` helper. | WhatsApp and phone (the main enquiry channels) were not measured at all. |
| `src/utils/leadTracking.test.js` | **New.** 8 Jest tests (event names, link_location detection incl. `data-cta`, ordinary links ignored, no personal data sent, no crash without analytics). | Verification. |
| `src/index.js` | Import + `installLeadTracking()` (client only). | Activates tracking. |
| `src/components/sections/Contact.jsx` | Form's `trackLead` now calls `trackFormLead(form)` (adds GA4 `generate_lead`; Meta `Lead` unchanged). | Form leads visible in GA4 too. |
| `src/components/layout/FloatingButtons.jsx` | Floating WhatsApp button + greeting bubble open WhatsApp with a page-aware message built from the page H1 in `seo.json`. Hubs/home/contact/legal keep the generic text. | Contextual enquiries + attribution. |
| `seo-audit/SEO-AUDIT-REPORT.md`, `KEYWORD-MAPPING.md`, `INDIA-CITY-SEO-STRATEGY.md`, `LEAD-GENERATION-PLAN.md`, `SEO-IMPLEMENTATION-REPORT.md` | **New** reports. | Deliverables. |

Not changed: design, CSS, layouts, animations, URLs, titles, descriptions, H1s, canonicals, robots, sitemap, schema, redirects, content, dependencies (`package.json` untouched).

## 2. Before / after

| | Before | After |
|---|---|---|
| WhatsApp click tracked | No | GA4 `whatsapp_click` + Meta `Contact` (with location and page type) |
| Phone click tracked | No | GA4 `phone_click` + Meta `Contact` |
| Form lead in GA4 | No | `generate_lead` (service + budget only) |
| Floating WhatsApp text on `/locations/noida/website-development` | "Hi Orizova Digital, I want to discuss a project" | "Hi Orizova Digital, I'm on your "Website Development Company in Noida" page and want to discuss my project." |
| SEO fields (title, description, canonical, robots, H1) on 221 pages | — | **Identical to live** (automated diff: 0 differences) |

## 3. Validation (actually run)

| Check | Result |
|---|---|
| `CI=true npm run build` (CRA + prerender) | ✅ 221 pages + 404, sitemap 221 URLs, llms.txt |
| ESLint on changed files | ✅ 0 errors (CI build also treats warnings as errors: passed) |
| `npm test` | ✅ 2 suites, 9 tests passed (existing App test + 8 new). The `act(...)` console warnings come from the existing App test. |
| Crawl of local build (221 URLs) | ✅ all 200, 1 H1 each, unique titles/descriptions, valid JSON-LD, 0 broken internal links, 0 images without alt/dimensions |
| Diff vs live SEO fields | ✅ 0 differences |
| Floating link in pre-rendered HTML | ✅ checked on home, service, city × service, blog, portfolio, contact |
| Hydration | Low risk: the link is computed from the route on both server (StaticRouter) and client. **Not browser-tested**, because the Chrome extension was not connected and no headless browser is installed. Check the console on 2–3 pages after the Vercel preview deploy. |
| Real-device / Lighthouse / Rich Results Test | **Not run in this session.** Run PageSpeed Insights and the Rich Results Test on the preview URL. |
| Visual testing | Not needed for layout (no markup/CSS changed); not performed. |

## 4. How to ship

```bash
git push -u origin seo-cro-audit-2026-12     # Vercel creates a preview deployment
# On the preview: open a service page, tap the WhatsApp button and check the message;
# DevTools console shows no errors.
# Then merge to main to deploy.
```
After deploy: add `REACT_APP_GA_ID` (and ideally `REACT_APP_WEB3FORMS_KEY`) in Vercel and redeploy. See LEAD-GENERATION-PLAN.md §3.

## 5. Remaining work

### Completed in this pass
Audit (technical, on-page, schema, duplicates, keywords with real volumes, SERP competitors), lead tracking, contextual WhatsApp messages, 5 reports.

### Needs your approval (not done)
1. (done in pass 2) Social retitle.
2. (done in pass 2) Ahmedabad + Chennai.
3. Later: merging zero-impression meta-ads / AI-video city pages into city hubs with 301s (only after 3 months of Search Console data).
4. Deleting legacy unused files (`cleanup-old-files.bat`).
5. Showing real proof (case-study numbers) in the PageBanner card on service/city pages (small visual change).

### Needs account access (you)
GA4 property + ID; Web3Forms key or FormSubmit activation + a test enquiry; Search Console (connect via Supermetrics or share a 3-month Pages + Queries export); Google Business Profile; directory profiles (GoodFirms, DesignRush, Semrush Agencies, TechBehemoths, IndiaMART); client reviews and testimonial permissions.

### Paid tools (optional)
Backlink and keyword-difficulty data (Ahrefs / Semrush). Not required for the next steps; Keyword Planner + Search Console are enough at this stage.

### Next safe improvements (no approval needed; next pass)
- Noida website page: add "website designing company in Noida" (1,900/mo) as a secondary heading/description phrase.
- Add 2–3 contextual links into the 6 weakest-linked blog posts and `/services/clinic-website-development` (list in SEO-AUDIT-REPORT.md §3B).
- Feature the Hyderabad case study on `/locations/hyderabad` and its meta-ads page.
- `data-cta` labels on key buttons.
