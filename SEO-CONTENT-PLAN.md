# SEO Content Plan — focus industries (plan only, nothing published)

**Branch:** `content-phase-4` · **Written:** 12 Dec 2026

Two buyer-intent blog posts for each of the 5 focus industries, plus 3 for AI video: 13 posts in all. Each one targets a search made by someone who is close to hiring help or spending money. Each one ends on the page with the right form: the industry page (website audit) or the AI video pages (free AI video idea & quote).

**Why AI video gets its own section:** in Search Console (last 3 months), `/blog/ai-video-production-cost-india` had the most impressions on the site (2,032). AI video pages also bring clicks: `/services/ai-avatar-videos` (8), `/locations/delhi/ai-video-production` (7), `/services/ai-video-production` (6) and `/locations/mohali/ai-video-production` (4). People already search for this; more posts can catch more of it.

## Rules for every post

- **Never invent facts.** No made-up stats, client names, results or reviews. Where a post needs a number, use a range, labelled as typical market prices or an estimate, as the existing cost guides do.
- **Check keywords before writing.** The keywords below are written from buyer intent, not pulled from a tool. Before writing, check them in Google Keyword Planner and Search Console. If a closer variant has more impressions, use it.
- **Links:** the call-out box goes in the middle of each post: add the slug to `src/data/blog/auditCta.js` with its industry, or `'ai-video'` for AI video posts (the AI video form is then added at the end of the post automatically). Link to the industry page in the intro or first section and again in the closing CTA. Add the post to `guideIndex` in `src/data/site/siteIndex.js` so it appears in "Helpful guides" on the relevant pages.
- **Format:** 1,500–2,000 words, with a quick answer near the top, one table where it helps, a checklist with steps, and 4–6 FAQs (these give FAQPage schema).
- **Clinic posts:** follow the NMC guidelines in force from 6 Oct 2026, with no testimonials, before/after images or guaranteed results. See `/blog/nmc-advertising-guidelines-doctors-clinics`.
- **Publishing a post:** add it to `src/data/blog/posts-*.js`, `answers.js` and `seo.json` (title ≤ 60 characters, description 140–155 characters). Then `npm run build`, and request indexing in Search Console.

---

## 1. Doctors & Clinics → `/industries/clinics`

### 1a. "Google Business Profile for Doctors: How to Rank Your Clinic on Google Maps (NMC-Safe)"
- **Target keyword:** google business profile for doctors
- **Secondary keywords:** clinic google maps ranking, doctor near me listing, google my business for clinic noida
- **Search intent:** a clinic owner who wants more calls from Maps and is deciding whether to do it themselves or hire help.
- **Outline:**
  1. Quick answer: the 6 things that decide Maps ranking for clinics
  2. Choosing categories for each speciality (single doctor vs multi-speciality)
  3. Name, address and timings, and why sector numbers matter in Noida
  4. Photos and posts that stay within the NMC guidelines (no patient faces, no before/after)
  5. Reviews after Explanation V: what clinics can and can't do, and how to reply safely
  6. A doctor-wise listing vs a single clinic listing
  7. A 30-day checklist (steps)
  8. FAQs
- **Links to:** `/industries/clinics` (main), `/services/local-seo`, `/blog/nmc-advertising-guidelines-doctors-clinics`

### 1b. "Clinic Website Must-Haves in 2026: 12 Pages and Features Patients Look For"
- **Target keyword:** clinic website design
- **Secondary keywords:** doctor website features, best website for clinic, clinic website noida
- **Search intent:** a doctor comparing website quotes.
- **Outline:**
  1. Quick answer list
  2. Doctor profile with registration number (Explanation III)
  3. Treatment pages written to educate, not promote
  4. Timings, fees and how to book
  5. Speed on mobile data
  6. WhatsApp and call tracking
  7. Privacy and consent on forms (DPDP Act)
  8. What to leave out: testimonials, "best doctor" claims
  9. Table: must-have / nice-to-have / avoid
  10. FAQs
- **Links to:** `/industries/clinics`, `/services/clinic-website-development`, `/blog/doctor-clinic-website-cost-india`

---

## 2. Real Estate → `/industries/real-estate`

### 2a. "Real Estate Lead Generation in Noida: Portals vs Meta Ads vs Google Ads (2026)"
- **Target keyword:** real estate lead generation noida
- **Secondary keywords:** property leads noida, real estate leads greater noida west, best source of real estate leads
- **Search intent:** a broker or builder deciding where to spend a lead budget.
- **Outline:**
  1. Quick answer: which channel suits which kind of project
  2. Property portals: what you pay for and what you get
  3. Meta lead forms vs landing pages, and why lead quality drops
  4. Google Search for high-intent "flats in sector X" searches
  5. Cost per lead vs cost per site visit, the number that matters
  6. RERA number and disclaimers in ads
  7. A comparison table of channels
  8. A follow-up process on WhatsApp in under 5 minutes
  9. FAQs
- **Links to:** `/industries/real-estate`, `/services/meta-ads`, `/services/google-ads`, `/blog/real-estate-leads-meta-ads`

### 2b. "Real Estate Website for Builders & Channel Partners: What It Needs to Generate Site Visits"
- **Target keyword:** real estate website development
- **Secondary keywords:** builder website design, project landing page real estate, channel partner website
- **Search intent:** a builder or channel partner looking for a developer.
- **Outline:**
  1. A project landing page vs a full company site
  2. Floor plans, price lists and the "price on request" debate
  3. RERA details on every project page
  4. Booking a site visit with WhatsApp and call tracking
  5. Speed with heavy images and walkthrough videos
  6. SEO for "project name + sector" searches
  7. Cost ranges (typical market, labelled)
  8. Checklist and FAQs
- **Links to:** `/industries/real-estate`, `/services/website-development`, `/blog/ai-video-ads-real-estate-india`

---

## 3. Coaching & Education → `/industries/education`

### 3a. "How to Get More Admissions for Your Coaching Institute: An Online Plan for 2026"
- **Target keyword:** how to get more students for coaching institute
- **Secondary keywords:** coaching institute marketing, admission enquiries online, coaching marketing noida
- **Search intent:** an institute owner before the admission season.
- **Outline:**
  1. Quick answer
  2. An admission calendar: what to run in which month
  3. Google Business Profile for each branch
  4. Demo-class booking pages
  5. Meta ads targeting parents vs students
  6. Results content that is honest (no unverifiable topper claims)
  7. WhatsApp follow-up sequences
  8. Measuring cost per admission, not cost per lead
  9. FAQs
- **Links to:** `/industries/education`, `/services/meta-ads`, `/services/local-seo`

### 3b. "Facebook & Instagram Ads for Coaching Institutes: Budget, Targeting and What Works"
- **Target keyword:** facebook ads for coaching institute
- **Secondary keywords:** instagram ads for coaching classes, coaching ads cost india
- **Search intent:** an institute owner ready to run ads.
- **Outline:**
  1. Quick answer with budget ranges, labelled as typical
  2. Lead forms vs WhatsApp click-to-chat
  3. Creatives: faculty intros, demo snippets, timetables
  4. Targeting by locality and age, and Meta's rules for minors
  5. Seasonal budget split
  6. Tracking through to admission
  7. Common mistakes
  8. FAQs
- **Links to:** `/industries/education`, `/services/meta-ads`, `/blog/meta-ads-cost-india`

---

## 4. Interior Designers & Architects → `/industries/architects`

### 4a. "How Interior Designers Get Clients Online: Instagram, Google and Houzz-Style Portfolios"
- **Target keyword:** how to get clients for interior design business
- **Secondary keywords:** interior designer marketing, interior design leads noida, marketing for architects
- **Search intent:** a studio owner who depends on referrals and wants a steady pipeline.
- **Outline:**
  1. Quick answer
  2. Portfolio website structure (project case pages)
  3. Instagram reels that show the process
  4. Google Business Profile for "interior designer near me"
  5. Qualifying leads: budget and property type on the form
  6. Ads for new-possession societies in Noida and Greater Noida West
  7. A follow-up process
  8. FAQs
- **Links to:** `/industries/architects`, `/blog/architect-portfolio-website-tips`, `/services/social-media-marketing`

### 4b. "Interior Design Leads from Meta Ads: How to Filter Out Low-Budget Enquiries"
- **Target keyword:** interior design leads
- **Secondary keywords:** meta ads for interior designers, qualified interior design leads
- **Search intent:** a designer who has tried ads and is unhappy with lead quality.
- **Outline:**
  1. Why cheap leads cost more
  2. Lead form questions that filter (budget band, possession date, property size)
  3. Creative that pre-qualifies (show finished price ranges honestly)
  4. Targeting new-possession projects
  5. Retargeting portfolio visitors
  6. A cost-per-qualified-lead table (typical ranges, labelled)
  7. FAQs
- **Links to:** `/industries/architects`, `/services/meta-ads`

---

## 5. D2C & E-commerce → `/industries/ecommerce-d2c`

### 5a. "Shopify Store Cost in India (2026): Setup, Apps, Themes and Monthly Fees"
- **Target keyword:** shopify store cost in india
- **Secondary keywords:** shopify website development cost, shopify monthly charges india
- **Search intent:** a founder budgeting a store launch.
- **Outline:**
  1. Quick answer table: DIY / freelancer / agency (typical ranges, labelled)
  2. Shopify plan fees (check current pricing before publishing)
  3. Theme vs custom design
  4. Apps that add monthly cost
  5. Payment gateway and COD charges
  6. GST, shipping and returns setup
  7. Hidden costs
  8. A checklist for comparing quotes
  9. FAQs
- **Links to:** `/industries/ecommerce-d2c`, `/services/ecommerce-solutions`, `/blog/shopify-vs-woocommerce-vs-custom-website-india`

### 5b. "Meta Ads for D2C Brands in India: How to Get Profitable ROAS (Not Just Sales)"
- **Target keyword:** meta ads for d2c brands
- **Secondary keywords:** facebook ads for ecommerce india, roas d2c india
- **Search intent:** a founder who is spending on ads but not making a profit.
- **Outline:**
  1. Quick answer: break-even ROAS formula (worked example with clearly fictional numbers)
  2. Pixel and Conversions API setup
  3. Creative testing (UGC and AI UGC)
  4. COD vs prepaid and the RTO effect on real ROAS
  5. Retargeting and catalogue ads
  6. When to scale
  7. FAQs
- **Links to:** `/industries/ecommerce-d2c`, `/services/meta-ads`, `/blog/ai-ugc-video-ads-guide`

---

## 6. AI Video → `/services/ai-video-production` and `/services/ai-avatar-videos`

These posts use the **free AI video idea & quote** offer, not the website audit. Set their `auditCta.js` value to `'ai-video'`.

### 6a. "AI Avatar Video Cost in India (2026): Stock Presenter vs Your Own Digital Twin"
- **Target keyword:** ai avatar video cost india
- **Secondary keywords:** ai spokesperson video price, digital twin video cost, ai presenter video hindi
- **Search intent:** a business that has decided on an avatar video and is comparing prices.
- **Outline:**
  1. Quick answer table: typical market ranges, clearly labelled. Research them first; never invent them.
  2. Stock presenter vs consent-based digital twin
  3. What drives cost: script length, languages, number of versions, edits
  4. Hindi/English and regional versions
  5. Consent and labelling (AI disclosure)
  6. Hidden costs
  7. Checklist for comparing quotes
  8. FAQs
- **Links to:** `/services/ai-avatar-videos` (main), `/blog/ai-video-production-cost-india`, `/services/ai-video-production`

### 6b. "AI UGC Ads vs Real Creator Videos: Which Gets Better Results for Indian Brands?"
- **Target keyword:** ai ugc ads vs real ugc
- **Secondary keywords:** ai ugc video india, ugc ads for d2c brands, ai ugc cost
- **Search intent:** a D2C or local brand choosing a creative route for Meta ads.
- **Outline:**
  1. Quick answer: when each one fits
  2. Speed and cost per version
  3. Trust and disclosure: AI labels, ASCI influencer rules for real creators
  4. Testing plan: run both, compare cost per result
  5. Categories where real creators still win (food, skincare demos)
  6. A comparison table
  7. FAQs
- **Links to:** `/services/ai-video-production`, `/services/ai-ugc-videos`, `/industries/ecommerce-d2c`, `/blog/ai-ugc-video-ads-guide`

### 6c. "AI Video Ads for Local Businesses in Delhi NCR: 12 Ideas You Can Run This Month"
- **Target keyword:** ai video ads for business
- **Secondary keywords:** ai video production delhi, ai reels for business, ai video marketing noida
- **Search intent:** a local business owner curious about AI video who wants concrete examples before asking for a quote.
- **Outline:**
  1. Quick answer
  2. 12 ideas grouped by goal: enquiries, store visits, offers, explainers. Label them as ideas, not past results.
  3. Which format suits which platform (reels, Meta ads, YouTube Shorts, WhatsApp status)
  4. Script structure: hook, proof, CTA
  5. What to avoid: fake testimonials, AI "customers", misleading claims, and the NMC rules for clinics
  6. How to brief an agency
  7. FAQs
- **Links to:** `/services/ai-video-production`, `/locations/delhi/ai-video-production`, `/locations/noida/ai-video-production`

---

## Suggested order

1. **6a** (AI avatar cost): builds on your most-seen page type (AI video cost) and links to `/services/ai-avatar-videos`, which already gets clicks.
2. **1a** (Clinics GBP): links from the new NMC post and has a strong local angle.
3. **2a** (Real estate leads in Noida): high commercial intent in your home market.
4. **5a** (Shopify cost): cost guides are already your strongest post type.
5. **3a** (Coaching admissions): publish 6–8 weeks before the April and July admission peaks.
6. **6c** (AI video ideas for Delhi NCR), then **4a** (interior designers), then the rest, about one post every two weeks.

After each post goes live, request indexing in Search Console. After about 6 weeks, compare its clicks and enquiries with the other posts, and do more of whichever kind works.
