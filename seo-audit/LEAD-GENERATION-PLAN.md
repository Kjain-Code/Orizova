# Lead Generation Plan — Orizova Digital

Date: 10 Dec 2026. Goal: more genuine WhatsApp, call and form enquiries from existing traffic, without changing the design.

## 1. Where enquiries come from today (from code + live crawl)

| Channel | Where | State before this pass |
|---|---|---|
| WhatsApp | Floating button (221 pages), greeting bubble, navbar/footer, hero CTAs, pricing "Choose plan", contextual buttons (~280 distinct pre-filled messages across the site) | Working; **not measured anywhere** |
| Phone | `tel:+917060824503` on every page | Working; **not measured** |
| Form | /contact (+ embedded sections) | Works via FormSubmit.co fallback (no Web3Forms key); Meta Pixel `Lead` only |
| Email | Obfuscated `mailto:` link | Working; not measured |

The main risk is not traffic. **Nobody can currently tell which page or channel produces enquiries**, so SEO effort can't be steered towards pages that convert.

## 2. Done in this pass

1. **Lead tracking for every WhatsApp / phone / email click** (`src/utils/leadTracking.js`, installed once in `src/index.js`).
   - GA4 events `whatsapp_click`, `phone_click`, `email_click`, plus `generate_lead` for the form. Parameters: `link_location` (navbar, footer, floating_button, floating_greeting, form, section name, or any `data-cta="…"` label), `page_type` (home, service, city, city_service, industry, blog_post, work, contact…) and `page_path`.
   - Meta Pixel: standard `Contact` event for WhatsApp/phone/email, `Lead` for the form (already existed, now shared).
   - One delegated listener, so the ~300 existing links need no edits and future links are covered automatically. No personal data is sent (tested: name and phone never leave the form).
2. **Page-aware floating WhatsApp message.** The chat now opens with, for example:
   - Service/city page: *Hi Orizova Digital, I'm on your "SEO Company in Noida" page and want to discuss my project.*
   - Blog: *… I read your guide "SEO Cost in India: …" and have a question about my business.*
   - Portfolio: *… I saw your work ("WIPO Group") and want something similar for my business.*
   - Home, hubs, contact and legal pages keep the existing generic message.
   You can see the source page of every chat, which makes the first reply faster and more relevant, and it works as attribution even without GA4.

## 3. Needs you (P0, about 30 minutes total)

| Step | Why | How |
|---|---|---|
| **A. Turn on GA4** | Without it, the new events go only to Meta | Create a GA4 property → copy `G-XXXXXXX` → Vercel → Project → Settings → Environment Variables → `REACT_APP_GA_ID` → redeploy. The prerender already writes the tag into every page and loads it after page load (no speed cost). |
| **B. Mark key events in GA4** | So they count as conversions | GA4 → Admin → Events → mark `whatsapp_click`, `phone_click`, `generate_lead` as **Key events** (they appear after the first real click). |
| **C. Meta custom conversions** | Optimise ads for real contact intent | Events Manager → `Contact` and `Lead` are standard events; create custom conversions if you want to split by `content_name` (whatsapp / phone). |
| **D. Make form email delivery reliable** | The form may be silently failing | Best: free Web3Forms key → `REACT_APP_WEB3FORMS_KEY` in Vercel → redeploy. Or check the orizovadigital@gmail.com inbox for FormSubmit's "Activate form" email. **Then send one test enquiry from the live site** and confirm it arrives. |
| **E. Link GA4 ↔ Search Console ↔ Google Ads** | See which queries lead to enquiries | GA4 → Admin → Product links. |

## 4. Recommended next (P1–P2, no redesign)

| # | Change | Where | Why | Approval |
|---|---|---|---|---|
| 1 | Add `data-cta="…"` labels to the 4–5 most important buttons (hero primary, pricing plans, CtaBand, contact cards) | Hero.jsx, ContentBlocks pricing, CtaBand.jsx, Contact.jsx | Cleaner `link_location` names in reports (tracking already works without them) | No |
| 2 | Show the **real proof** (₹67 per enquiry Ads Manager result; Search Console growth; PageSpeed 94/100) in the PageBanner right-hand card on service and city pages, not only on /case-studies | PageBanner.jsx | Competitors rank with unverifiable claims; verified proof is Orizova's differentiator | Design OK? |
| 3 | Social-media city pages: retitle to "Social Media Marketing Agency in {City}" | seo.json + socialCities.js | Matches what people search (see KEYWORD-MAPPING.md) | **Yes** |
| 4 | Contextual WhatsApp text for "Choose plan" buttons: include the city on city pages | ContentBlocks pricing | Faster qualification | No |
| 5 | Set business hours | contact.js `hours` | Shown on contact page; sets reply expectations | Your hours |
| 6 | Portfolio pages (287–445 words): add the client's problem, what was built, timeline, and one measurable outcome or quote **with permission** | projects.js | Thin pages; case studies convert best | Client data |
| 7 | Add a short "What happens after you message us" (3 steps) block near the form | Contact.jsx | Reduces hesitation; no new fields | No |

## 5. Contact form review

| Check | Result |
|---|---|
| Fields | Name*, Phone*, Email, City, Service, Budget, Message*. Reasonable; only 3 required. No change recommended. |
| Labels / accessibility | All fields labelled; status message `aria-live`; honeypot spam trap |
| Validation | Native HTML required + `type=email/tel`. Adequate. |
| Success state | Clear message + optional "send on WhatsApp too" |
| Failure state | Hands the enquiry to WhatsApp, so the lead isn't lost |
| Duplicate submits | Button disabled while sending |
| Delivery | **Unverified**, see 3-D |

## 6. Local and off-site lead sources (highest leverage, needs your accounts)

1. **Google Business Profile** as a service-area business ("Orizova Digital", same phone and website; categories Internet marketing service + Website designer). This is the main route into the "near me" map pack ("digital marketing agency near me" 12,100/mo; "website designer near me" 5,400/mo). Don't add an address you don't publicly operate from.
2. **Reviews** from real clients (WIPO Group, Ganesh Creation, FPS Subtitle, Morphic Spaces, the Hyderabad real-estate client) on Google and Clutch.
3. **Directories** that rank for the target terms: GoodFirms, DesignRush, Semrush Agency Partners, TechBehemoths, IndiaMART (identical name, phone and website). Add each profile URL to `contact.js → sameAs`.
4. "Website by Orizova Digital" credit link on client sites (with permission).

## 7. How to read the results (after GA4 is live)

GA4 → Reports → Engagement → Events → `whatsapp_click` → add secondary dimension **Page path** (or the custom dimensions `page_type` / `link_location` after registering them under Admin → Custom definitions). Compare enquiries per page type every month. Pages with traffic but no clicks get CTA/content work first, and city/service pages that produce enquiries get deeper content first.
