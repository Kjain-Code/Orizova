// Answer-first summaries ("Quick answer" box) for AEO / GEO.
// Rules: lead with the direct answer, 40–80 words, name the brand and the
// place, facts only (no invented prices, numbers, clients or results).
// Rendered by components/content/QuickAnswer.jsx; also used for /llms.txt.
// Section: blog posts (with takeaways).

const answers = {
  '/blog/whatsapp-automation-for-business-india': {
    q: 'How can a business automate WhatsApp in India?',
    a: 'Start with the free WhatsApp Business app for greeting messages, away messages and quick replies. Move to the official WhatsApp Business API when several people share one number, or when your store, form or CRM should send messages by itself. Automate one repeated message first, collect permission from customers, and always let them reach a person.',
    takeaways: [
      'Automate repeated messages. Keep complaints and pricing talks human.',
      'A good chatbot asks one question at a time and hands over early.',
      'Bulk messages need permission and, on the API, an approved template.',
      'Unofficial bulk sender tools can get your number blocked.',
    ],
  },
  '/blog/whatsapp-business-api-pricing-india': {
    q: 'How much does the WhatsApp Business API cost in India?',
    a: 'Meta charges per delivered message. For an Indian number it lists ₹0.8631 for marketing and ₹0.115 for utility messages, before GST. The first 1,000 service replies a month are free for each business number, then ₹0.115 each. The platform with the inbox and automation is a separate fee. Orizova Digital gives a custom quote for the plan.',
    takeaways: [
      'You pay on delivery, not on sending.',
      'Offers make up most of the bill. Order updates cost little.',
      'Since 1 October 2026, utility messages are charged inside the 24-hour window too.',
      'India rates stay the same on Meta’s 1 January 2027 card.',
    ],
  },
  '/blog/whatsapp-business-app-vs-api': {
    q: 'Should I use the WhatsApp Business app or the API?',
    a: 'Use the app if one person can answer every chat and you have only a few orders a day. Use the API when a team shares one number, COD orders need confirming every day, or your store should send messages by itself. Meta also lets one number use both, so the owner can keep the app while order messages run through the API.',
    takeaways: [
      'The app is for a person. The API is for a team and a store.',
      'The API needs approved templates to start a conversation.',
      'New businesses start at 250 people in 24 hours.',
      'Do not delete your account before checking the route for your number.',
    ],
  },
  '/blog/reduce-cod-rto-whatsapp-confirmation': {
    q: 'How does WhatsApp confirmation reduce COD RTO?',
    a: 'Send a WhatsApp message soon after a COD order with the item, amount and area, and three buttons: confirm, change address or cancel. Ship the confirmed orders, correct the wrong addresses and stop the cancelled ones. This catches bad addresses, duplicates and buyers who changed their mind. It does not fix courier delays or every refusal at the door.',
    takeaways: [
      'Ask before dispatch, with buttons instead of open questions.',
      'Send one reminder, then follow a clear rule for no reply.',
      'Keep offers out, so it stays a utility message.',
      'Compare RTO before and after for the same areas.',
    ],
  },
  '/blog/whatsapp-abandoned-cart-recovery-shopify': {
    q: 'How do I recover abandoned carts on Shopify with WhatsApp?',
    a: 'Connect your Shopify store to the WhatsApp Business API, collect permission at checkout, and send an approved template when a checkout is left unfinished. Start with a helpful reminder after 30 to 60 minutes and one more the next day. Stop as soon as the order is placed. You can message only shoppers who gave a number and agreed.',
    takeaways: [
      'You need the API, a store connection and opt-in at checkout.',
      'Cart reminders are marketing messages in Meta’s categories.',
      'Help first. Keep any discount for the last message.',
      'Send replies to a person who can answer.',
    ],
  },
  '/blog/whatsapp-business-api-setup-documents': {
    q: 'What documents are needed for the WhatsApp Business API in India?',
    a: 'Keep five things ready: a live website, one business proof (GST certificate, Udyam registration, Certificate of Incorporation or Shop Act licence), admin access to Meta Business Manager, a phone number that can receive an OTP, and a payment card for Meta’s charges. The business name should match on the proof, the website and Business Manager.',
    takeaways: [
      'Use a fresh number if you can. Moving one can lose chat history.',
      'Match your legal name everywhere before you apply.',
      'New businesses start at 250 unique people in 24 hours.',
      'Meta alone decides on verification and the blue tick.',
    ],
  },
  '/blog/how-to-choose-whatsapp-api-provider-india': {
    q: 'How do I choose a WhatsApp API provider in India?',
    a: 'Check four things before you pay. The provider should use the official Cloud API, keep the account in your own Meta Business Manager, show the full monthly cost including any margin on Meta’s charges, and explain how you can leave with your number and contacts. Then ask for a live demo with your own use case, and get the answers in writing.',
    takeaways: [
      'The account and number should be in your name.',
      'Ask for one worked example of the total monthly cost.',
      'Avoid anyone who offers to message a bought list.',
      'Nobody except Meta can approve a blue tick.',
    ],
  },
  '/blog/ai-ugc-vs-human-ugc-cost-india': {
    q: 'Is AI UGC cheaper than a human UGC creator in India?',
    a: 'Often, yes — especially for extra versions. Published 2026 estimates in India put a standard human creator video at about ₹5,000–₹25,000 and a short AI social video at about ₹3,000–₹25,000, so compare the cost of the full set of versions you need. Use AI UGC to test hooks and angles quickly, and real creators for testimonials and trust-heavy products.',
  },
  '/blog/click-to-whatsapp-ads-india': {
    q: 'What are click-to-WhatsApp ads and what do they cost in India?',
    a: 'Click-to-WhatsApp ads are Facebook and Instagram ads whose button opens a WhatsApp chat with your business. You pay Meta for the ads, and it reports a cost per conversation started, which varies by city, audience and creative. In one real Orizova Digital campaign for villa plots in Hyderabad, it averaged about ₹67 per conversation, with 39 WhatsApp enquiries in six days.',
  },
  '/blog/real-estate-lead-generation-india': {
    q: 'How do builders and brokers generate real estate leads in India?',
    a: 'The reliable system has five parts: a landing page for each project with price, floor plans and RERA details; Meta and Google ads that filter by locality, configuration and price; an instant WhatsApp reply and a human follow-up within minutes; a CRM that records which leads visited; and feeding those outcomes back to the ad platforms so they optimise for site visits.',
  },
  '/blog/instagram-ideas-for-clinics': {
    q: 'What can clinics post on Instagram under the NMC guidelines?',
    a: 'Clinics can post educational and factual content: explanations of conditions and procedures, preparation and aftercare, myth-vs-fact posts, timings and booking information, hygiene and equipment explainers, and short reels of their own doctors sharing general health information. Testimonials, before/after photos, discounts as inducements, superlatives and AI-generated promotional campaigns should be avoided under the NMC guidelines in force since 6 October 2026.',
  },
  '/blog/nmc-advertising-guidelines-doctors-clinics': {
    q: 'What do the NMC advertising guidelines 2026 allow doctors and clinics to post?',
    a: 'The NMC Guidelines on Ethical Advertising and Public Communication, in force from 6 October 2026, allow doctors and clinics to share factual, verifiable information (name, qualifications, registration number, services, facilities, timings, location and fees) and non-promotional health education. They prohibit promotional testimonials and reviews, before-and-after photos, guarantees and superiority claims, fake or paid engagement, inducements and AI-generated promotional campaigns. This is a summary, not legal advice.',
    takeaways: [
      'Show name, qualifications and SMC/NMR registration number on online posts.',
      'No promotional testimonials or patient reviews, even with consent.',
      'No before-and-after photos, guarantees, “best” or “No.1” claims.',
      'AI promotional campaigns are prohibited; compliant AI content must be labelled.',
      'Doctors stay responsible for what agencies and influencers publish.',
    ],
  },
  '/blog/video-editing-charges-india': {
    q: "How much does video editing cost in India?",
    a: "Published 2026 rates in India put reel editing at about ₹500–₹5,000 or more per video, and corporate or brand videos at about ₹5,000–₹25,000 or more. One analysis of listings found median asking prices of ₹1,122 an hour and ₹1,250 per finished minute. Footage, captions, graphics, versions and revisions decide the price. These are market rates, not Orizova’s prices.",
    takeaways: [
      "Reel edit: about ₹500–₹5,000+ (published market rates).",
      "Length, footage volume and graphics drive the price.",
      "Monthly packages suit weekly posting; per-video suits one-offs.",
      "Agree revision rounds before starting.",
      "A clear brief means fewer, cheaper revisions.",
    ],
  },
  '/blog/ai-video-ads-real-estate-india': {
    q: "How do real estate developers use AI videos?",
    a: "Builders, developers and plot sellers in India use AI presenter ads, project walkthroughs made from renders and photos, and location explainers on Instagram and Facebook. They work best combined with real site footage, kept accurate to the brochure with artist’s impressions labelled, and showing the project’s RERA registration details. Orizova Digital makes AI real-estate video ads for projects across India.",
    takeaways: [
      "AI suits under-construction projects and many languages.",
      "Combine AI ads with real site footage for trust.",
      "Show RERA details and keep claims accurate.",
      "Never present an AI presenter as a real buyer.",
      "Measure site visits, not just leads.",
    ],
  },
  '/blog/doctor-clinic-website-cost-india': {
    q: 'How much does a doctor or clinic website cost in India?',
    a: 'Published 2026 estimates put a basic solo-doctor website in India at about ₹15,000–₹35,000, a clinic site with booking at about ₹40,000–₹85,000 and a multi-doctor clinic site at about ₹85,000–₹1.5 lakh. Some agencies quote ₹90,000–₹2.5 lakh for a custom clinic website. Budget yearly for domain, hosting and maintenance. Orizova Digital builds clinic websites across India with a fixed, itemised quote.',
    takeaways: [
      'Solo doctor: about ₹15,000–₹35,000; clinic with booking: about ₹40,000–₹85,000 (published estimates).',
      'Treatment pages and content writing drive most of the cost.',
      'Booking, more doctors, branches and languages push the price up.',
      'Budget yearly for domain, hosting and maintenance.',
      'Keep the domain and logins in the clinic’s name.',
    ],
  },
  '/blog/website-development-cost-india': {
    q: "How much does a website cost in India?",
    a: "Hostinger’s 2026 guide puts a small business website in India at about ₹10,000–₹80,000, a custom 10–20 page site at ₹80,000–₹1.5 lakh and an agency-built online store at ₹1.5 lakh upwards. The cost depends on the type of site (business site, landing page, online store or web app), custom design versus a template, the number of pages, who writes the content, features like booking or payments, and the SEO and tracking setup. Orizova Digital builds websites for businesses across India with a fixed, itemised quote.",
    takeaways: [
      "Type of site and custom design drive most of the cost.",
      "Content writing is often the hidden job.",
      "Budget yearly for domain, hosting and maintenance.",
      "Compare itemised quotes, not totals.",
      "Keep the domain and accounts in your name.",
    ],
  },
  '/blog/get-customers-from-instagram-local-business': {
    q: "How can a local business get customers from Instagram?",
    a: "Set up the profile so it is easy to enquire (what you do and where in the name, call and WhatsApp buttons, highlights with services and reviews), post reels that answer buyers’ questions and show real results, reply to DMs within the hour, and track enquiries that mention Instagram. Add location-targeted ads once the basics work. Orizova Digital manages Instagram for local businesses across India.",
    takeaways: [
      "Name field should say what you do and where.",
      "Reels that answer questions beat greetings.",
      "The first useful reply usually wins the customer.",
      "Count enquiries, not likes.",
      "Fix the profile before spending on ads.",
    ],
  },
  '/blog/meta-ads-cost-india': {
    q: "How much do Facebook and Instagram ads cost in India?",
    a: "Facebook and Instagram ads have no fixed price in India. You set the budget and an auction decides how far it goes. Published 2026 estimates put costs at about ₹60–₹250 per 1,000 impressions, ₹4–₹50 per click and ₹150–₹2,000 per lead, plus 18% GST. Agency fees are separate. Work out your budget as customers wanted × leads per customer × cost per lead.",
    takeaways: [
      "Published estimates: ₹4–₹50 per click, ₹150–₹2,000 per lead.",
      "18% GST and any agency fee come on top of ad spend.",
      "Budget = customers × leads per customer × cost per lead.",
      "Cheap instant-form leads often cost more per customer.",
      "Fresh creatives and fast follow-up lower costs.",
    ],
  },
  '/blog/seo-cost-india': {
    q: "How much does SEO cost in India?",
    a: "SEO cost in India depends on competition, whether you target one city or the whole country, the state of your website and how much content is needed. A sensible monthly package covers technical fixes, on-page work, new content, local SEO, genuine authority building and reports that show enquiries. Treat ranking guarantees and bulk backlinks as red flags.",
    takeaways: [
      "Price depends on competition, scope and website condition.",
      "Good SEO includes technical, content, local and authority work.",
      "No one can guarantee a #1 ranking on Google.",
      "Own your website, Search Console and Business Profile.",
      "Judge SEO by calls and enquiries, not rankings alone.",
    ],
  },
  '/blog/whatsapp-marketing-for-business-india': {
    q: "How does WhatsApp marketing work in India, and what does it cost?",
    a: "Start with the free WhatsApp Business app. Teams that need bulk messages and automation use the WhatsApp Business API through a provider: Meta’s listed India rate is about ₹0.86 per delivered marketing message and ₹0.115 per utility message, before GST and provider charges. To reach new customers, run click-to-WhatsApp ads. Only message people who have agreed to hear from you.",
    takeaways: [
      "Free app for small businesses; API for teams and bulk messages.",
      "Marketing messages: about ₹0.86 each to Indian numbers, before GST.",
      "Click-to-WhatsApp ads open a free messaging window of up to 7 days.",
      "Only message opted-in contacts with approved templates.",
      "Unofficial bulk-sender tools get numbers banned.",
    ],
  },
  '/blog/what-does-a-social-media-manager-do': {
    q: "What does a social media manager do?",
    a: "A social media manager plans a business’s monthly content calendar, writes reel hooks, scripts and captions, edits reels and designs posts, publishes on a fixed schedule, replies to comments and messages, and reports what worked each month. The owner only approves the plan, shares occasional phone clips and answers serious enquiries. Managing a page is separate from running paid ads.",
    takeaways: [
      "Plans, creates, posts, replies and reports — every month.",
      "You approve the plan and share a few clips; no daily work.",
      "Never buy followers; the account must stay in your name.",
    ],
  },
  '/blog/social-media-marketing-cost-india': {
    q: "How much does social media management cost in India?",
    a: "Published 2026 estimates put social media management in India at about ₹15,000–₹50,000 a month with a freelancer, ₹30,000–₹1.5 lakh with a small agency and ₹1 lakh or more with a full-service agency. Reels, shoots, number of platforms and replies decide the price. Ad budget is always separate. These are market estimates, not Orizova’s prices.",
    takeaways: [
      "Freelancer: about ₹15,000–₹50,000 a month (published estimate).",
      "Reels, shoots and replies move the price most.",
      "Management fee and ad budget are separate.",
      "A package needs a plan, replies and reports.",
      "Judge by enquiries over two to three months.",
    ],
  },
  '/blog/b2b-lead-generation-manufacturers-india': {
    q: "How can manufacturers in India get B2B leads online?",
    a: "Indian manufacturers get B2B enquiries online by building a website with a page per product range, specifications and proof of capability, ranking those pages on Google, running search ads for exact product + manufacturer searches, reaching dealers with Meta and LinkedIn, and replying to every enquiry the same day with a catalogue on WhatsApp. B2B portals help with volume but should not be the only channel.",
    takeaways: [
      "Product pages with specifications win B2B searches.",
      "Show factory, capacity, quality and certifications.",
      "Use Google for buyers searching, Meta/LinkedIn for dealers.",
      "Filter retail buyers with a qualifying question.",
      "Fast quotes and follow-up win the order.",
    ],
  },
  '/blog/ai-ugc-video-ads-guide': {
    q: 'What are AI UGC video ads and when should brands use them?',
    a: 'AI UGC video ads are creator-style ads — a presenter talking to camera about a product — where the presenter or scenes are made with AI. They are best for testing many hooks, angles and languages quickly and for simple product demos. Real creators and customers remain the right choice for testimonials, results and trust-heavy categories, and realistic AI content should be labelled in India.',
    takeaways: [
      'Use AI UGC to test many hooks and languages quickly.',
      'Script from real product benefits; edit like a real ad with captions.',
      'Never fake testimonials or AI “experts”.',
      'Label realistic AI presenters; use real likenesses only with consent.',
      'Re-make winning messages with real people for trust.',
    ],
  },
  '/blog/ai-video-production-cost-india': {
    q: 'How much does AI video production cost in India?',
    a: 'Published 2026 estimates put a short AI reel or ad in India at about ₹3,000–₹25,000 per video, and professional agency work at about ₹25,000–₹1,20,000 per finished minute. Script, number of versions, languages, presenter and editing decide where a quote falls. These are market estimates from other production companies, linked in the table below, not Orizova’s prices.',
    takeaways: [
      'Short AI reel or ad: about ₹3,000–₹25,000 (published estimates).',
      'Agency work: about ₹25,000–₹1,20,000 per finished minute.',
      'Monthly batches cost less per video than one-offs.',
      'Ask about revisions, sizes, music and file ownership.',
      'Compare finished samples, not just prices.',
    ],
  },
  '/blog/ai-video-vs-traditional-video-shoot': {
    q: 'Should a brand use AI video or a traditional video shoot?',
    a: 'Use AI video when the job is volume, speed or versions — ad testing, product catalogues, multilingual content, explainers and offers. Use a real shoot when the video depends on viewers believing what they see is real — testimonials, results, places, people and hero brand films. Most brands do best with a hybrid: AI to find winning messages, real shoots for proof.',
    takeaways: [
      'AI wins on speed, versions and cost per variation.',
      'Real shoots win on trust, proof and real places.',
      'Ask: does this video depend on viewers believing it is real?',
      'Test with AI, then shoot the winners and the proof.',
      'Label realistic AI content.',
    ],
  },
  '/blog/how-long-does-seo-take': {
    q: 'How long does SEO take to show results?',
    a: 'Google says SEO usually needs four months to a year to put improvements in place and then see the benefit. In practice, technical fixes and Google Business Profile changes can show movement within weeks, specific city and service searches start ranking in two to three months, and steady enquiries from search typically build between four and twelve months — faster for established sites, slower for new domains and competitive industries.',
    takeaways: [
      'Expect first signs (impressions, indexing) in weeks, enquiries in months.',
      'Local SEO on Google Maps is usually the fastest win for nearby customers.',
      'Specific city and service searches rank before broad, competitive ones.',
      'Track impressions, queries and enquiries — rankings move last.',
      'Nobody can guarantee a #1 ranking; be wary of anyone who does.',
    ],
  },
  '/blog/shopify-vs-woocommerce-vs-custom-website-india': {
    q: 'Which is better for an online store in India: Shopify, WooCommerce or a custom website?',
    a: 'Shopify is quickest to launch with the least technical work, but adds a monthly plan, GST and — because Shopify Payments is not available in India — a transaction fee on online payments through gateways like Razorpay. WooCommerce has no platform fee and full control but needs good hosting and regular maintenance. A custom store costs more to build and suits B2B pricing, complex products or high traffic.',
    takeaways: [
      'Shopify: fastest start, but plan fees, app costs and per-sale fees add up.',
      'WooCommerce: free plugin and full control; budget for hosting and upkeep.',
      'Custom: no platform fee and top speed, for non-standard needs.',
      'Compare running costs over two to three years, not just build price.',
      'All three can rank on Google; speed and unique content matter most.',
    ],
  },
  '/blog/google-ads-cost-india': {
    q: 'How much does Google Ads cost in India?',
    a: 'Google Ads has no fixed price or minimum spend: you set an average daily budget and, for search campaigns, pay when someone clicks. The cost per click depends on industry, city, keyword intent, competition and the quality of your ad and landing page. Work out a budget as enquiries wanted × cost per click ÷ conversion rate, using Keyword Planner for the click cost; GST is added for Indian billing.',
    takeaways: [
      'You control the budget; Google can spend up to 2× on a day but no more than 30.4× the daily average in a month.',
      'Clicks cost more in competitive industries and metro cities.',
      'Budget = enquiries wanted × cost per click ÷ conversion rate.',
      'Negative keywords, landing pages and conversion tracking stop most waste.',
      'Review weekly and change slowly.',
    ],
  },
  '/blog/get-recommended-by-chatgpt-google-ai': {
    q: 'How can my business get recommended by ChatGPT and Google AI Overviews?',
    a: 'There is no special trick. Google says AI Overviews and AI Mode have no extra requirements beyond being indexed and eligible for a snippet, and OpenAI asks sites to allow its OAI-SearchBot crawler for ChatGPT search. Then make each key page answer buyer questions clearly near the top, keep your business details identical everywhere, add matching schema, and build genuine reviews and mentions on trusted sites.',
    takeaways: [
      'AI answers are built on crawled, indexed web pages — strong SEO is the foundation.',
      'Put a quotable, factual answer at the top of every key page.',
      'Use the same business name, address, phone and description everywhere.',
      'Reviews and genuine mentions on other sites make you easier to recommend.',
      'Re-check the same buyer questions in AI tools every month.',
    ],
  },
  '/blog/website-visitors-but-no-enquiries': {
    q: 'Why does my website get visitors but no enquiries?',
    a: 'Usually because the traffic is the wrong audience, the page does not say clearly what you do and where, contacting you takes too much effort, there is too little proof to trust you, or the site is slow or broken on phones. Check traffic sources first, then add a clear headline, one page per service, click-to-call and WhatsApp buttons, real reviews and photos, and fix speed.',
    takeaways: [
      'Check the traffic is buyers in your area before redesigning anything.',
      'Say what you do, for whom and where in the first screen.',
      'Sticky call and WhatsApp buttons on mobile are often the biggest win.',
      'Real reviews, photos and a clear process build trust.',
      'Track calls, WhatsApp clicks and forms, and change one thing at a time.',
    ],
  },
  '/blog/how-to-choose-digital-marketing-agency': {
    q: 'How do I choose a good digital marketing agency in India?',
    a: 'Ask who will own your domain, ad accounts and website (it should be you), how enquiries and lead quality are tracked, what the monthly report contains, whether the quote is fixed and itemised, whether ad spend is paid directly to Google and Meta, and what the exit terms are. Avoid agencies that guarantee #1 rankings or a fixed number of leads.',
    takeaways: [
      'Your domain, ad accounts and Google profile should always be in your name.',
      'Judge agencies on tracked enquiries and lead quality, not clicks.',
      'Get a fixed, itemised quote and keep ad budget separate from the fee.',
      'Guaranteed rankings or lead numbers are a red flag.',
    ],
  },
  '/blog/website-cost-in-delhi-ncr': {
    q: 'How much does a website cost in Delhi NCR?',
    a: 'Website cost in Delhi NCR depends mainly on the number of pages, design approach (template or custom), who writes the content, features like booking or payments, the platform, SEO and speed setup, and ongoing costs like domain, hosting and maintenance. A one-page landing site costs least; multi-page sites and online stores cost more. Always compare itemised quotes.',
    takeaways: [
      'Price is mostly time and responsibility — cheap quotes often leave out content, SEO setup, mobile testing or hosting.',
      'Seven factors decide cost: pages, design, content, features, platform, SEO/speed setup and ongoing costs.',
      'Compare itemised quotes on what is included, not just the total.',
      'Make sure the domain is registered in your own name.',
    ],
  },
  '/blog/google-business-profile-guide': {
    q: 'How do I optimise my Google Business Profile?',
    a: 'To optimise a Google Business Profile: claim and verify it correctly, choose the most accurate primary category, fill every field (hours, services, areas, description), add real photos, build a steady flow of genuine reviews and reply to them, post updates regularly, and make sure your name, address and phone match everywhere else online. The profile is free.',
    takeaways: [
      'Google ranks local results on relevance, distance and prominence.',
      'The primary category is one of the most important choices on the profile.',
      'Genuine reviews, collected steadily, matter more than a one-time burst.',
      'Keep your business name, address and phone identical across the web.',
    ],
  },
  '/blog/meta-ads-vs-google-ads': {
    q: 'Meta Ads or Google Ads — which is better for a local business?',
    a: 'Google Ads catches people who are already searching for your service, so it suits urgent, high-intent needs. Meta Ads (Facebook and Instagram) reaches people before they search, so it suits visual offers, events and creating demand. Many local businesses use both. Judge each by cost per qualified lead or sale, not just cost per click.',
    takeaways: [
      'Google = intent (people searching now). Meta = interruption (people discovering you).',
      'Meta often has a lower cost per lead, but lead quality varies more.',
      'Give each campaign a few weeks and enough budget before deciding.',
      'Running both together often works best once tracking is in place.',
    ],
  },
  '/blog/get-more-patients-clinic-online': {
    q: 'How can a clinic get more patients online under the 2026 NMC rules?',
    a: 'Under the NMC guidelines in force from 6 October 2026, a clinic should focus on factual information: an accurate, complete Google Business Profile, a website with a doctor directory (qualifications and registration numbers), clear service pages, timings and booking, doctor-approved educational content and a smooth patient experience. Requesting reviews, testimonials, before-and-after images, guarantees and offers should be avoided.',
    takeaways: [
      'Fix your Google Business Profile: category, timings, services, photos and booking link.',
      'Show every doctor’s qualifications and registration number on the website.',
      'Don’t request reviews or share testimonials; consent does not make them allowed.',
      'Ads only for facts such as a new branch, timings or a health camp, on a fixed fee.',
    ],
  },
  '/blog/real-estate-leads-meta-ads': {
    q: 'How do I get better-quality real-estate leads from Facebook and Instagram ads?',
    a: 'Put the filter in the ad itself (location, configuration, price), add two or three qualifying questions to the lead form, respond within minutes, send higher-intent buyers to a landing page, use creatives that show the real project, teach Meta which leads were good, and measure cost per site visit instead of cost per lead.',
    takeaways: [
      'Most poor leads come from forms set for maximum volume and slow follow-up.',
      'Two or three custom questions is usually the right length.',
      'Real-estate ads must follow Meta’s Special Ad Category rules.',
      'Cost per site visit is a better measure than cost per lead.',
    ],
  },
  '/blog/how-to-get-a-business-website-india': {
    q: 'How do I get a business website made in India?',
    a: 'Decide what the website must achieve, prepare your content (services, photos, contact details), choose a developer by checking live work and an itemised quote, then go through planning, design, development, testing and launch. Once content is ready, a landing page takes about a week and a 5–10 page business website about 2–4 weeks. Keep the domain in your own name.',
    takeaways: [
      'Prepare content and photos before development starts — it is the most common delay.',
      'Ask for live examples and an itemised quote before you pay.',
      'A 5–10 page business website usually takes about 2–4 weeks once content is ready.',
      'After launch, set up Google Search Console and Google Business Profile.',
      'Old free Google business.site websites no longer work — use a website on your own domain.',
    ],
  },
  '/blog/website-development-cost-chandigarh': {
    q: 'How much does website development cost in Chandigarh?',
    a: 'Website cost in Chandigarh, Mohali and Panchkula depends on the number of pages, design approach, content writing and features. A landing page costs much less than a multi-page business website, and an online store or web app costs more again. Ask about recurring costs — domain, hosting, paid plugins — and compare itemised quotes.',
    takeaways: [
      'Quotes differ because the scope behind them differs.',
      'Domain and hosting are sometimes included only for the first year.',
      'WordPress can be cheaper at the start; paid plugins renew every year.',
      'The cheapest quote often leaves out content, SEO setup or support.',
    ],
  },
  '/blog/choose-web-development-company-chandigarh': {
    q: 'How do I choose a web development company in Chandigarh?',
    a: 'Check their real, live work on your own phone; verify their claims; ask for an itemised quote that says who writes the content and what SEO setup is included; confirm you will own the domain, hosting and code; and ask what support you get after launch. Be wary of anyone who guarantees first-page Google rankings.',
    takeaways: [
      'Open their live websites on your phone, not just screenshots.',
      'Get scope, content writing and SEO setup in writing.',
      'Make sure the domain and hosting are in your name.',
      'Nobody can guarantee first-page rankings — Google decides.',
    ],
  },
  '/blog/instagram-ideas-restaurants-cafes': {
    q: 'What should restaurants and cafes post on Instagram?',
    a: 'Restaurants and cafes do well posting food close-ups and preparation, the place and its vibe, the people behind it, reasons to visit now (offers, events, new dishes) and trust-building answers (timings, location, reviews). A sustainable routine of a few reels a week plus daily stories, shot well on a phone with a location tag, works better than bursts.',
    takeaways: [
      'Mix five themes: food, place, people, reasons to come now, and trust.',
      'Consistency beats bursts — a few reels a week plus stories.',
      'Good light, steady shots and clear audio matter more than the camera.',
      'Always add a location tag and a clear way to book or order.',
    ],
  },
  '/blog/architect-portfolio-website-tips': {
    q: 'What makes a good architect or interior designer portfolio website?',
    a: 'A good architect portfolio website shows a curated set of the best, most relevant projects with clear structure, loads large images quickly, explains the studio’s process and fee approach, filters enquiries by project type and budget, and works together with Instagram and Google Business Profile.',
    takeaways: [
      'Quality over quantity — show your best, most relevant projects.',
      'Optimise images so the site stays fast on mobile.',
      'Explain how you work and share typical budgets to filter enquiries.',
      'Link the website and Instagram so each supports the other.',
    ],
  },
  '/blog/loan-agent-lead-generation': {
    q: 'How can loan agents and DSAs get quality leads online?',
    a: 'Build trust first with a clear website and Google profile, use Google search to reach people already looking for loans, use Meta ads for reach, reply on WhatsApp within the first few minutes, publish helpful content, and follow compliance rules — such as not using bank or NBFC logos without permission. Measure files logged and disbursals, not just leads.',
    takeaways: [
      'Trust comes before ads — a transparent website is strongly recommended.',
      'Home loans, business loans and loan against property have strong search demand.',
      'Fast WhatsApp follow-up decides lead quality.',
      'Never use bank logos in ads without explicit permission.',
    ],
  },
  '/blog/local-seo-checklist': {
    q: 'What is a local SEO checklist for small businesses?',
    a: 'A local SEO checklist covers five areas: a complete and accurate Google Business Profile, a steady flow of genuine reviews with replies, website pages for each service and area with your name, address and phone, consistent citations and local links, and tracking calls, direction requests and website visits from Maps.',
    takeaways: [
      'Google Business Profile is the foundation of local SEO.',
      'Reviews and replies build prominence over time.',
      'Each service and area you serve deserves a useful page.',
      'Check profile details monthly and post every week or two.',
    ],
  },
};

export default answers;
