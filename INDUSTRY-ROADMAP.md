# Industry Page Roadmap (plan only, no pages changed)

**Branch:** `content-phase-4` · **Written:** 12 Dec 2026

How to bring the remaining industry pages up to the template used by the 5 focus pages (`/industries/clinics`, `/real-estate`, `/education`, `/architects`, `/ecommerce-d2c`). Order: **restaurants first**, then salons, weddings, CA/professional services and gyms.

**Why restaurants first:** `/blog/instagram-ideas-restaurants-cafes` is the site's top blog post in Search Console (15 clicks, 674 impressions in the last 3 months). Its audit box now links readers to `/industries/restaurants-cafes`. So that page already gets visitors from the blog, and it should be the strongest page in the group.

## Where these pages are today

The word counts are visible text in the page's main content, measured on the built site (about 350 words of each count is shared boilerplate).

| Page | Words | Blocks | FAQs | Audit form |
|---|---|---|---|---|
| `/industries/salons-beauty` | ~684 | cards, prose, faq | 4 | No (links to /contact) |
| `/industries/events-weddings` | ~634 | cards, prose, faq | 4 | No |
| `/industries/restaurants-cafes` | ~848 | older inline format in `industries.js` | 5 | No |
| `/industries/professional-services` | ~717 | cards, prose, faq | 4 | No |
| `/industries/fitness-wellness` | ~653 | cards, prose, faq | 4 | No |

The focus pages have about 1,250–1,500 words of copy unique to each page, plus problems, services, compliance, process, example ideas, 6–7 FAQs and their own audit form.

## The focus template (what to copy)

Each focus page is one data file in `src/data/industries/focus/`. Use `clinics.js` as the model.

1. **Fields:**
   - Meta fields: `slug`, `focus: true`, `auditIndustry`, `serviceType`, `waMessage`, `banner`
   - Form and CTA copy: `auditTitle`, `auditIntro`, `ctaTitle`, `ctaSubtitle`
   - Content: `intro {h2, paras}` and `answer {q, a}`, the quick answer for AI search
2. **Blocks, in order:**
   1. **Problems** (cards, 4–5): the real reasons businesses in this industry don't get enquiries
   2. **Services** (cards with `role: 'services'`, 4): each one links to a service page
   3. **Industry rules or seasonality** (prose with bullets): the angle no competitor page covers
   4. **Process** (4 steps): Free audit → Strategy → Build & launch → Monthly growth
   5. **Example ideas:** labelled as ideas, not past results
   6. **FAQ** (6–7): FAQPage schema is added automatically
   7. **Links:** related services and guides
3. **Placement:** register the page in `src/data/industries/focus/index.js` and remove it from `more/index.js` (or from `industries.js` for restaurants). Do the same in `answers.js`.

### Choice before starting: "focus" or "upgraded"?

Today, `focus: true` turns on the audit form and NCR-city schema. A separate list, `focusIndustries` in `siteIndex.js`, controls the navbar, footer, home "Who we help" strip and the hub's big cards. **Keep that list at 5.** If it grows, the menus get crowded and "five industries we know inside out" stops being true.

**Recommendation:**
- Upgrade pages with `focus: true` for the template and the audit form, but do not add them to `focusIndustries`.
- In `IndustriesPage.jsx`, add a small "Recently upgraded" row, or simply let them sit in "Other industries" with richer content.
- Add each new industry to `AUDIT_INDUSTRIES` in `src/components/common/AuditForm.jsx`, so the auto-filled value matches the form's dropdown.

## Never invent, same as everywhere else

No client names, results, reviews or stats. Example ideas must be labelled as ideas. Proof sections stay out until real case studies exist.

---

## 1. Restaurants & Cafes → `/industries/restaurants-cafes`
- **Technical first step:** this page is still an inline object in `src/data/industries/industries.js` (older format). Move it to its own file in `focus/` with the new fields.
- **Primary keyword:** restaurant marketing agency in Noida
- **Secondary keywords:** cafe instagram marketing, restaurant google maps ranking
- **Problems to cover:**
  - delivery-app commission dependency
  - not ranking for "cafe near me" in their sector
  - inconsistent Instagram
  - menu not on Google
- **Industry angle:**
  - direct orders and table reservations vs aggregators
  - Google Business Profile: menu, photos, attributes, posts
  - reels that show the food and the place
  - local creator collaborations, disclosed properly under ASCI's influencer guidelines
- **Example ideas:** weekday lunch reels; menu-item posts for "near me" searches; event nights for a cafe.
- **FAQs:** Zomato/Swiggy vs own website; influencer cost; how many posts a week; Google reviews (never buy them).
- **Links:** `/blog/instagram-ideas-restaurants-cafes`, `/services/instagram-management`, `/services/local-seo`.
- **Audit form:** set `focus: true` so the page gets its own audit form. Readers arriving from the Instagram ideas post can then enquire without leaving the page. Today the blog box sends them to `/contact#audit`, because this page has no form.
## 2. Salons & Beauty Studios → `/industries/salons-beauty`
- **Primary keyword:** digital marketing for salons in Noida
- **Secondary keywords:** salon marketing, beauty parlour instagram marketing
- **Problems to cover:**
  - empty weekday slots
  - Instagram looks great but brings no bookings
  - Google listing has old timings and prices
  - discount-only promotions eat margins
- **Industry angle (prose):**
  - booking-led Instagram (WhatsApp booking from the bio and stories)
  - managing peak and off-peak demand
  - claims rules for skin and hair services: ASCI guidance on beauty and cosmetic claims, and Meta's personal-attributes ad policy
  - where the work is clinical (hair transplant, dermatology), point to `/industries/skin-hair-clinics` and the NMC post
- **Example ideas:** a "first visit" offer that doesn't train clients to wait for discounts; stylist-intro reels; a festive and wedding-season calendar.
- **FAQs:** cost of salon marketing; Instagram vs Google; whether to show prices; handling bad reviews; offers that don't hurt margins; how soon bookings rise.
- **Links:** `/services/instagram-management`, `/services/local-seo`, `/blog/get-customers-from-instagram-local-business`.
- **New blog to pair with it:** "Salon Marketing Ideas That Fill Weekday Slots".

## 3. Wedding Venues & Event Businesses → `/industries/events-weddings`
- **Primary keyword:** wedding venue marketing
- **Secondary keywords:** banquet hall marketing noida, event planner leads
- **Problems to cover:**
  - aggregator dependency and commission
  - leads that ask only for price
  - seasonality (muhurat dates)
  - photos that don't show capacity or layout
- **Industry angle:**
  - planning by wedding season (Nov–Feb and Apr–Jun peaks; check against the year's muhurat calendar)
  - lead forms that capture date, guest count and budget
  - venue pages for each hall or lawn
  - Google Business Profile with 360° photos
- **Example ideas:** "check date availability" WhatsApp flow; a capacity and layout visual for each hall; a reel series from a real setup, shared with the client's permission.
- **FAQs:** venue website vs aggregator listings; cost per enquiry; off-season promotion; showing price ranges.
- **Links:** `/services/meta-ads`, `/services/video-editing`, `/services/website-development`.


## 4. CAs, Consultants & Professional Firms → `/industries/professional-services`
- **Primary keyword:** digital marketing for CA firms
- **Secondary keywords:** website for chartered accountants, consultant lead generation
- **Problems to cover:**
  - referral-only growth
  - outdated website
  - no content for "GST registration in Noida"-type searches
  - unclear which services to promote
- **Industry angle (important):**
  - Professional bodies restrict advertising. CAs must follow ICAI's rules on websites and advertising. Lawyers in India are barred from advertising under Bar Council of India rules, so legal-practice marketing must stay informational.
  - Write a careful compliance section like the clinic one, with a "not legal advice" note. Check the current ICAI guidelines before writing; don't rely on memory.
- **Example ideas:** service explainer pages (factual); LinkedIn thought leadership in the partner's own name; a compliance calendar as useful content.
- **FAQs:** whether CAs can advertise; website rules; LinkedIn vs Google; cost; how long SEO takes.
- **Links:** `/services/linkedin-management`, `/services/website-development`, `/services/seo`.
- **Split later:** if CA demand grows, split out a dedicated `/industries/ca-firms` page. Only do it with enough unique content, never as a thin copy.

## 5. Gyms, Fitness & Wellness → `/industries/fitness-wellness`
- **Primary keyword:** gym marketing in Noida
- **Secondary keywords:** fitness studio instagram marketing, gym membership leads
- **Problems to cover:**
  - January spike, then a drop
  - trial visitors who don't convert
  - transformation posts that break platform rules
  - Google listing ignored
- **Industry angle:**
  - trial-to-membership funnel
  - seasonality (New Year, pre-summer, pre-wedding)
  - transformation and health claims: Meta's policies on before/after and body image, and ASCI guidance on health claims
  - for physiotherapy or dietitian services involving medical practitioners, link to the NMC post
- **Example ideas:** trainer-intro reels; a free-trial booking flow on WhatsApp; class-schedule posts for each locality.
- **FAQs:** cost; whether to show membership prices; transformation photos; offers; retention.
- **Links:** `/services/social-media-marketing`, `/services/meta-ads`, `/services/local-seo`.

---

## Order and effort

| # | Page | Why this order | Effort |
|---|---|---|---|
| 1 | Restaurants & Cafes | Already gets readers from the top blog post; needs moving out of the old format first | 1–1.5 days |
| 2 | Salons & Beauty | Close to clinics (same compliance thinking), strong local intent | 1 day |
| 3 | Wedding & Events | Seasonal, so finish before the Apr–Jun season content | 1 day |
| 4 | CA & Professional | Needs a careful ICAI / Bar Council check before writing | 1.5 days |
| 5 | Gyms & Fitness | Clear seasonal funnel, simple compliance angle | 1 day |

**Checklist for each page:**
- 1,200–1,800 words of copy unique to that page
- Title ≤ 60 characters, description 140–155 characters, updated `lastmod` in `seo.json`
- The industry added to `AUDIT_INDUSTRIES`
- `npm run build` passes: 0 broken links, valid JSON-LD
- Mobile check
- Request indexing in Search Console

**After these five:** dental clinics and skin & hair clinics are next, since they already link to the NMC post. Then home services, retail showrooms, immigration consultants, manufacturers & exporters, hotels & travel, startups & SaaS, and loan agents.
