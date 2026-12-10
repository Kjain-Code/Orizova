# Keyword Mapping — Orizova Digital

Date: 10 Dec 2026. Supersedes nothing: the older `keyword-map.csv` (Oct 2026) is kept for history.

**Data source:** Google Ads Keyword Planner, location India, language English, *average monthly searches* (rounded by Google into buckets such as 260 / 390 / 720 / 880 / 1,300 / 2,400). Pulled 10 Dec 2026 through the connected Google Ads login (read-only).
**Not available:** keyword difficulty (no SEO tool connected), current Google rankings, impressions and CTR (Search Console not connected). Keyword Planner "competition" is **ad** competition, not SEO difficulty, so it is not shown. "n/a" = Google returned no figure (too few searches).

## 1. Core commercial keywords — India level

| Keyword | Avg monthly searches (IN) | Intent | Mapped page |
|---|---|---|---|
| digital marketing agency | 49,500 | Transactional | `/` (home) + `/services/digital-marketing` |
| seo services | 22,200 | Transactional | `/services/seo` |
| digital marketing services | 14,800 | Transactional | `/services/digital-marketing` |
| digital marketing agency near me | 12,100 | Local transactional | City hubs + Google Business Profile (map pack) |
| website development company / web development company | 9,900 | Transactional | `/services/website-development` |
| digital marketing company | 9,900 | Transactional | `/services/digital-marketing` |
| seo agency | 6,600 | Transactional | `/services/seo` |
| website design company | 5,400 | Transactional | `/services/website-development` |
| website designer near me | 5,400 | Local transactional | City website-development pages + GBP |
| social media management | 5,400 | Mixed | `/services/social-media-marketing` |
| seo company | 4,400 | Transactional | `/services/seo` |
| website development services | 4,400 | Transactional | `/services/website-development` |
| seo services in india | 2,900 | Transactional | `/services/seo` |
| local seo services | 2,400 | Transactional | `/services/local-seo` |
| google ads cost | 1,900 | Commercial investigation | `/blog/google-ads-cost-india` |
| website development cost in india | 1,600 | Commercial investigation | `/blog/website-development-cost-india` |
| google ads agency | 1,300 | Transactional | `/services/google-ads` |
| ecommerce website development | 1,300 | Transactional | `/services/ecommerce-solutions` |
| shopify website development | 1,000 | Transactional | `/services/ecommerce-solutions` (+ `/blog/shopify-vs-woocommerce-vs-custom-website-india`) |
| seo cost in india | 1,000 | Commercial investigation | `/blog/seo-cost-india` |
| website development cost | 1,000 | Commercial investigation | `/blog/website-development-cost-india` |
| social media management services | 1,000 | Transactional | `/services/social-media-marketing` |
| real estate digital marketing agency | 1,000 | Transactional (industry) | `/industries/real-estate` |
| meta ads agency | 720 | Transactional | `/services/meta-ads` |
| ecommerce website development company | 720 | Transactional | `/services/ecommerce-solutions` |
| facebook ads agency | 590 | Transactional | `/services/meta-ads` |
| google ads management services | 480 | Transactional | `/services/google-ads` |
| ai video ads / ai ugc ads | 390 / 390 | Transactional | `/services/ai-video-production`, `/services/ai-ugc-videos` |
| ai video production / ai video agency | 320 / 320 | Transactional | `/services/ai-video-production` |
| digital marketing agency for small business | 260 | Commercial | `/services/digital-marketing` (section) |
| ai ugc video | 210 | Transactional | `/services/ai-ugc-videos` |
| ai video production company | 210 | Transactional | `/services/ai-video-production` |
| instagram management services | 140 | Transactional | `/services/instagram-management` |
| clinic website development | 10 | Transactional | `/services/clinic-website-development`. Low volume, but a high-intent niche. Fine as a sub-service; don't expect traffic from the head term. |

## 2. Main page map (one primary intent per page)

| Page URL | Primary keyword | Secondary keywords | Intent | Priority | Recommended action |
|---|---|---|---|---|---|
| `/` | website development & digital marketing agency India | digital marketing agency, web development company | Brand + transactional | P1 | Keep. Title/H1 already aligned. |
| `/services/website-development` | website development company (9,900) | website design company (5,400), website development services (4,400) | Transactional | P1 | Keep. "website design company" is a strong synonym; already in body copy. Make sure one H2 uses "website design". |
| `/services/seo` | seo services (22,200) | seo agency, seo company, seo services in india | Transactional | P1 | Keep. Title "SEO Services in India \| SEO Company" covers both. |
| `/services/digital-marketing` | digital marketing services (14,800) | digital marketing company (9,900) | Transactional | P1 | Keep. |
| `/services/local-seo` | local seo services (2,400) | google business profile optimisation | Transactional | P2 | Keep. |
| `/services/google-ads` | google ads agency (1,300) | google ads management services (480) | Transactional | P2 | Keep. Re-check CLS on mobile. |
| `/services/meta-ads` | meta ads agency (720) | facebook ads agency (590) | Transactional | P2 | Keep. Make sure "Facebook ads agency" appears in an H2 (people still search "facebook"). |
| `/services/ecommerce-solutions` | ecommerce website development (1,300) | shopify website development (1,000), ecommerce website development company | Transactional | P2 | Keep. |
| `/services/social-media-marketing` | social media management (5,400) | social media management services (1,000), social media marketing agency | Mixed | P2 | Keep (national level, "management" has volume here). |
| `/services/ai-video-production` + 3 AI sub-services | ai video ads / ai video production | ai ugc ads, ai video agency | Transactional | P3 | Keep. Small but real national demand. |
| `/services/clinic-website-development` | clinic website development | doctor website design | Transactional niche | P3 | Keep. Add 2–3 in-content links from clinic industry pages and blogs. |
| `/blog/*-cost-*` (website, SEO, Google Ads, Meta Ads, social, AI video) | "{service} cost in india" | price, charges, packages | Commercial investigation | P1 | Keep. Each links to its service page (verify the in-content link is present near the price table). |

**Cannibalisation check:** no two pages share a primary keyword. The national service pages target "{service} India / services". City pages target "{service} in {city}". The two layers are separated (README rule) and their text overlap is low (0.08–0.12 similarity between a city page and its national page).

## 3. City keyword volumes (India, avg monthly)

| City | Website development company in … | SEO company in … | Digital marketing agency in … | Page today |
|---|---|---|---|---|
| Delhi | 2,400 (+ "website designing company in delhi" 5,400) | 3,600 | 8,100 | ✅ hub + 5 |
| Noida | 2,400 (+ "website designing company in noida" 1,900) | 2,900 | 2,900 | ✅ hub + 5 |
| Gurugram (searched as "gurgaon") | 720 | 1,600 | 2,900 | ✅ hub + 5 |
| Ghaziabad | 260 | 320 | 880 | ✅ hub + 5 |
| Faridabad | 390 | 2,400 | n/c | ✅ hub + 5 |
| Mumbai | 4,400 | 8,100 | 6,600 | ✅ hub + 5 |
| Bengaluru ("bangalore") | 4,400 | 4,400 | 8,100 | ✅ hub + 5 |
| Hyderabad | 1,000 | 1,000 | 6,600 | ✅ hub + 5 |
| Pune | 2,900 | 3,600 | 5,400 | ✅ hub + 5 |
| Chennai | 2,900 | 3,600 | 6,600 | ❌ none |
| Ahmedabad | 2,400 | 3,600 | 8,100 | ❌ none |
| Kolkata | 1,300 | 1,900 | 4,400 | ❌ none |
| Jaipur | 2,900 | 2,400 | 4,400 | ✅ hub + 5 |
| Lucknow | 1,300 | 880 | 4,400 | ✅ hub + 5 |
| Chandigarh | 1,000 | 1,600 | 2,400 | ✅ hub + 5 |
| Surat | 880 | 1,600 | n/c | ❌ none |
| Ludhiana | 260 | 390 | n/c | ✅ hub + 5 |
| Indore | 1,300 | 1,000 | 3,600 | ❌ none |
| Nagpur | 320 | n/c | n/c | ❌ none |
| Kochi | 720 | n/c | n/c | ❌ none |
| Coimbatore | 4,400 | n/c | n/c | ❌ none |
| Visakhapatnam | n/a | n/c | n/c | ❌ none |
| Bhubaneswar | 720 | n/c | n/c | ❌ none |
| Patna | 590 | 880 | 880 | ❌ none |
| Vadodara | 390 | n/c | n/c | ❌ none |

n/c = not checked in this pull (kept to the keywords most likely to matter); n/a = Google returned no figure.
Other existing city pages (not in the 25-city list): Greater Noida (website dev 140, DM agency 260), Indirapuram (DM agency 30, website dev n/a), Meerut (140), Dehradun (480), Agra (140), Kanpur (480), Varanasi (210), Mohali (590), Panchkula, plus Chandigarh Tricity.

## 4. City × service mapping (existing URLs)

| URL pattern | Primary keyword | Verified demand | Verdict |
|---|---|---|---|
| `/locations/{city}` | digital marketing agency in {city} | **Highest in every city** (880–8,100) | Correct target. Keep. |
| `/locations/{city}/website-development` | website development company in {city} | 140–4,400 | Correct. Delhi correctly uses "Website **Designing** Company in Delhi" (5,400 vs 2,400). **Noida**: add "website designing company in Noida" (1,900) as a secondary in H2/description. |
| `/locations/{city}/seo` | seo company in {city} | 320–8,100 | Correct. Keep. |
| `/locations/{city}/social-media-marketing` | currently "Social Media Management in {city}" | "social media management in delhi" **20**; Noida n/a. People search "**social media marketing agency in {city}**" (Noida 390, Gurugram 170, Delhi 1,000, Mumbai 880, Bangalore 880) | **Retitle** to "Social Media Marketing Agency in {City}", with "management" kept as the secondary. Needs your approval (you chose the wording on 24 Nov). |
| `/locations/{city}/meta-ads` | meta ads agency in {city} | Delhi 110, Mumbai 20, "facebook ads agency in delhi" 30 | Very low demand. Keep the pages (indexed, low risk), but **do not create more**. |
| `/locations/{city}/ai-video-production` | ai video production in {city} | **n/a for Delhi and Mumbai** (no measurable searches) | Lowest value. Keep for now (indexed, no harm seen), but **do not create more**. Consider consolidating into city hubs later if Search Console shows zero impressions after 3 months (approval needed). |

## 5. Informational → commercial links (keep or add)

| Blog | Must link to (in content, near the answer) |
|---|---|
| website-development-cost-india, website-cost-in-delhi-ncr, website-development-cost-chandigarh | `/services/website-development` + the matching city page |
| seo-cost-india, local-seo-checklist, google-business-profile-guide | `/services/seo`, `/services/local-seo` |
| google-ads-cost-india, meta-ads-cost-india, meta-ads-vs-google-ads | `/services/google-ads`, `/services/meta-ads` |
| doctor-clinic-website-cost-india, get-more-patients-clinic-online | `/services/clinic-website-development`, `/industries/clinics` |
| architect-portfolio-website-tips | `/industries/architects`, `/portfolio/morphic-spaces` |
| loan-agent-lead-generation | `/industries/finance-loan-agents`, `/services/meta-ads` |
| real-estate-leads-meta-ads, ai-video-ads-real-estate-india | `/industries/real-estate`, `/case-studies` (Hyderabad villa plots) |
