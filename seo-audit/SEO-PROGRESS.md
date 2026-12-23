# SEO full fix — progress (branch: seo-full-fix)

Started 23 Dec 2026. Say "continue" to resume from the first unchecked step.
Report: seo-audit/orizovadigital.co.in-audit/FULL-AUDIT-REPORT.md and ACTION-PLAN.md (local only, not committed: the GitHub repo is public)

- [x] 1. Doctor check, clean tree, branch created, past notes read, homepage drift baseline (id 1)
- [x] 2a. Shared crawl data
- [x] 2b. Audit agents: 13 ran; google skipped (no API access, export used), maps skipped (paid data)
- [x] 2c. Report + action plan
- [x] 3.1 Indexing, crawling, canonicals, redirects, links
- [x] 3.2 Raw HTML content (checked: everything is already in the HTML, nothing to fix)
- [x] 3.3 Titles, descriptions, headings
- [x] 3.4 Internal links
- [x] 3.5 Schema and sitemap
- [x] 3.6 Images and speed
- [x] 3.7 Service content, FAQs, AI search
- [x] 3.8 City pages
- [x] 3.9 Search Console priorities: www check, five cost guides, seven buyer searches, AI cost questions, internal links
- [x] 4. Build, mobile + desktop checks, WORK-LOG
- [x] 5. Hinglish summary

## Owner decisions (23 Dec 2026)
- Own prices stay removed; market price source links stay (items 1, 2).
- Home and Noida page targeting unchanged (item 3). Google tag not delayed (item 6).
- Influencer and Email Marketing removed as services (item 4).
- WIPO link stays removed; label is now "Investment Portal Website" (item 5).
- White-on-green WhatsApp buttons changed to #15803D (item 13).

Still open: items 7–12 and 14.

## Needs Kritika
**Decide**
1. Own prices (social plans and the AI video starting price) are removed everywhere because of the "never show prices" rule. They were added earlier on purpose, so please confirm. The old numbers are saved only on this computer, in the audit folder.
2. Every market price range now links its source. Most sources are other agencies' or tool companies' pages, because no independent price survey was found. Are you comfortable linking to them? The case study ad spend is also kept.
3. Home and /locations/noida both target "digital marketing agency in Noida". Suggestion: let the Noida page own it and use Delhi NCR / India wording on the home page. Not changed, because the home wording was chosen on 12 Dec.
4. Digital Marketing lists "Influencer Marketing" and "Email Marketing". Are these really offered? If not, remove them from `src/data/services/services.js`.
5. The WIPO Group site did not open on 23 Dec, so its link is removed. Send the new address if there is one. The portfolio card still says "Live Investment Platform".
6. Loading the Google tag later would speed up phones, but very short visits may not be counted. OK to try?

**Do (outside the code)**
7. Search Console: after deployment, request indexing for /services/seo, /services/website-development and the other pages with no impressions.
8. LinkedIn: website field still has the old vercel.app address, one old post links www.orizova.com and shows package prices, and the page name is "Orizova" instead of "Orizova Digital".
9. Google Business Profile: create or verify it with the address hidden.
10. Justdial shows an address and a start date that may be wrong. Correct them there (details in findings/local.md).
11. Ask real clients for Google and Clutch reviews.
12. Profiles on GoodFirms, DesignRush, Semrush, IndiaMART, Bing Places. Add a Bing Webmaster key if you want backlink data.

**Privacy**
14. The GitHub repo is public, so code notes and older versions (which contain the old plan prices) can be read by anyone. Consider making it private.

**Optional**
13. White text on the bright green WhatsApp buttons (greeting popup and the home goal picker) has low contrast (1.98:1). The contact page already uses a darker green, #15803D. Not changed, because it is a design choice.

**www check:** all 7 www URLs already return 308 to the same non-www path. No Vercel change is needed.

**City pages:** all kept. No merging, removal or noindex (your decision, 23 Dec). Next to improve: /locations/chandigarh/website-development, /locations/mumbai/seo, /locations/varanasi/seo.

Before-data for the 30-day comparison: seo-audit/orizovadigital.co.in-audit/BEFORE-DATA.md (kept on this computer only, because the GitHub repo is public).
