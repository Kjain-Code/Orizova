# SEO Phase 2 — plan (branch `seo-phase-2`)

Rules: no new npm packages, no invented reviews/numbers/clients, PageSpeed mobile 95+,
no thin or near-duplicate pages, **one primary keyword per page**. Every keyword below
was checked against the 229 routes in `src/data/site/seo.json` and the blog titles.
AI video ads start from ₹1,299 (Indian pages only; no ₹ on global pages).

## Step 0 — what the data showed

| Finding | Decision |
|---|---|
| `/services/ai-ugc-videos` already targets "AI UGC video ads" | **Do not create a second page.** Move it to `/services/ai-ugc-ads` (rewritten to 1,200+ words), 301 `/services/ai-ugc-videos` → `/services/ai-ugc-ads`, update every internal link. |
| `/blog/ai-video-ads-real-estate-india` (published 5 Dec, 9 days old) uses the head term "AI video ads for real estate" | New service page `/services/ai-video-ads-real-estate` owns the commercial term. The blog is re-angled to the how-to term "AI videos in real estate marketing" (new title/H1/meta) and links to the service page. |
| `/locations/varanasi` already exists | Not created again; strengthened like the other priority cities. |
| Restaurants page is `/industries/restaurants-cafes` | Upgrade that URL (no new URL). |
| `/industries/dental-clinics` owns "digital marketing for dental clinics" | Clinics page gets a short dental section that links there; it does not compete for the term. |
| `/blog/real-estate-leads-meta-ads` targets "real estate leads from Facebook ads (quality)" | New blog targets the broader system term "real estate lead generation in India" (ads + landing page + WhatsApp follow-up + CRM) and links to the older post for ad-quality detail. |
| `/industries/ecommerce-d2c` title is "Shopify Website Development Agency in Noida" | "Shopify store development" H2 stays on that page (same intent); links to `/services/ecommerce-solutions`. |
| Location hubs: ~340–600 unique words each | Strengthen 15 priority hubs (local intro, focus-industry section, local FAQs). Thin pages listed in the summary. |

## A) Industry + service (India)

| Page | Change | Primary keyword (page) | New H2 sections → link |
|---|---|---|---|
| /industries/clinics | add 4 H2 sections (NMC-safe) | digital marketing for doctors (unchanged) | clinic website design → /services/clinic-website-development · website for doctors → same · Google Business Profile for clinics → /services/local-seo · dental clinics → /industries/dental-clinics |
| /industries/real-estate | add 5 H2 sections | real estate digital marketing agency Noida (unchanged) | real estate website design → /services/real-estate-website-development · project landing page → same · Facebook ads for real estate leads → /services/meta-ads · click-to-WhatsApp ads for real estate → /blog/click-to-whatsapp-ads-india · AI video for real estate → /services/ai-video-ads-real-estate |
| /industries/education | add 3 H2 sections | digital marketing for coaching institutes (unchanged) | coaching institute website · admission leads Facebook ads · school website design |
| /industries/architects | add 3 H2 sections | digital marketing for interior designers (unchanged) | interior designer website · portfolio website for architects · Instagram marketing for interior designers |
| /industries/ecommerce-d2c | add 3 H2 sections | Shopify website development agency (unchanged) | Shopify store development · Meta ads for ecommerce · AI UGC ads for D2C brands → /services/ai-ugc-ads |
| /industries/restaurants-cafes | upgrade to focus template (problems, services, process, examples, FAQ, audit form) | restaurant digital marketing agency | — |
| /services/clinic-website-development | strengthen (direct answer, more sections, FAQ, links) | clinic website development | — |
| **NEW** /services/real-estate-website-development | 1,200+ words | real estate website development | builder websites, project landing pages, RERA details, lead capture |
| **NEW** /services/ai-video-ads-real-estate | 1,200+ words, real villa/plot AI videos | AI video ads for real estate | — |
| **MOVED** /services/ai-ugc-ads (was ai-ugc-videos) | rewrite to 1,200+ words, from ₹1,299, Hindi & English, use cases by industry | AI UGC ads | — |
| **NEW** /ai-video-samples | gallery by industry, AI video form, VideoObject schema | AI video samples / AI video ad examples | — |
| /blog/ai-video-ads-real-estate-india | re-angle title/H1/meta, link to service page | AI videos in real estate marketing | — |
| /blog/instagram-ideas-restaurants-cafes | link to restaurants page | (unchanged) | — |

New blogs (one keyword each):

| URL | Primary keyword | Links to |
|---|---|---|
| /blog/ai-ugc-vs-human-ugc-cost-india | AI UGC vs human UGC cost | /services/ai-ugc-ads |
| /blog/click-to-whatsapp-ads-india | click to WhatsApp ads | /services/meta-ads, /industries/real-estate |
| /blog/real-estate-lead-generation-india | real estate lead generation India | /industries/real-estate, /services/real-estate-website-development |
| /blog/instagram-ideas-for-clinics | Instagram post ideas for clinics | /industries/clinics |

## B) Locations (existing pages only)

Strengthen hubs with a genuinely local intro, a "focus industries in <city>" section linking
the focus industry pages, and 3 local FAQs: Noida, Greater Noida, Ghaziabad, Delhi, Gurugram,
Lucknow, Kanpur, Varanasi, Meerut, Agra, Dehradun, Jaipur, Chandigarh, Mohali, Hyderabad.
Real work only: Hyderabad (villa plots, Meta click-to-WhatsApp, 39 enquiries in 6 days, from
caseStudies.js), Chandigarh Tricity (Morphic Spaces website). Primary keyword per hub is
unchanged ("digital marketing agency in <city>").

All `/locations/*/ai-video-production` pages: add links to /services/ai-ugc-ads and /ai-video-samples.

## C) Global

| URL | Primary keyword | Notes |
|---|---|---|
| **NEW** /global | AI video ads & web development for global brands (outsource to India) | remote process, time-zone overlap, Email/WhatsApp/Zoom, "international payments accepted", "pricing on request in USD", form with Country field |
| **NEW** /white-label-agency-partner | white label AI UGC ads / white label web development India | NDA-friendly, agency branding, realistic turnaround, process |
| **NEW** /ai-video-ads-dubai-real-estate | AI video ads for Dubai real estate | English only (Arabic left out), real villa AI videos as samples |

Schema: Organization `areaServed` = India + Worldwide; the 3 global pages `areaServed` =
United States, United Kingdom, United Arab Emirates, Australia, Canada. Neutral English,
no ₹ on these pages. Footer: "Work with us from abroad" + "White-label for agencies". Nav: "Global".

## D) Everywhere
- Direct 2–3 line answer at the top, FAQ + FAQPage schema, internal links on every new/changed service page.
- Service schema `offers` only where a real price exists: AI video pages in India → from ₹1,299 INR.
- All new pages in seo.json (→ sitemap, route meta), llms.txt groups, nav/footer where relevant.
- New main description in facts.js / llms.txt / Organization schema.

## Status (2026-12-14)

All Phase 2 items shipped: industry sections, restaurants focus upgrade, /ai-video-samples, 4 blogs, 15 priority city hubs, global pages (/global, /white-label-agency-partner, /ai-video-ads-dubai-real-estate), Organization areaServed India + Worldwide, new main description in facts and llms.txt. Not yet done: the thin city x service pages (list in the summary).
