// /industries/clinics — focus landing page (Noida / Delhi NCR).
// Primary keyword: "digital marketing for doctors in Noida".
// Compliance: written to follow the NMC Guidelines on Ethical Advertising and
// Public Communication (in force from 6 Oct 2026). Healthcare work is for
// clinics, hospitals and diagnostic centres as institutions: factual
// information only, no personal promotion of an individual doctor, no
// testimonials, no before/after images, no guaranteed outcomes, no offers as
// inducements, and fixed monthly fees only (never per lead / per patient /
// results-based — NMC cl. 8.1 vii–viii).

const clinics = {
  slug: 'clinics',
  focus: true,
  auditIndustry: 'Doctors & Clinics',
  serviceType: 'Digital marketing for clinics, hospitals and diagnostic centres',
  waMessage: 'Hi Orizova, I run a clinic and want a free audit of my website and Google listing.',
  banner: 'NMC-compliant marketing for clinics, small hospitals and diagnostic centres in Noida, Greater Noida, Delhi and Ghaziabad: a factual website, an accurate Google Maps listing and educational content, so patients nearby find correct information.',
  auditTitle: 'Free audit for your clinic’s website & Google listing',
  auditIntro: 'Tell us about your clinic or diagnostic centre. We check your website, Google Business Profile and how you appear for searches near you, then send the first fixes on WhatsApp — with NMC rules in mind.',
  ctaTitle: 'Let patients near you find correct information about your clinic',
  ctaSubtitle: 'Get a free audit of your clinic website and Google listing — no obligation.',
  intro: {
    h2: 'Patients in Noida search on their phone before they call',
    paras: [
      'A parent in Sector 62 with a feverish child or someone in Greater Noida West with a toothache: almost all of them open Google Maps first. They compare the clinics shown, check timings, location and which specialities are available, and decide in a couple of minutes. The clinic with clear, accurate information usually gets the call.',
      'Orizova Digital works with clinics, small hospitals and diagnostic centres in Noida and across Delhi NCR. We set up the factual information patients look for, keep your Google listing accurate, publish educational content and run factual announcement ads for things like a new branch, new timings or a health camp. Since 6 October 2026 that care is not optional: the National Medical Commission’s advertising guidelines apply to websites, social media, WhatsApp and even AI-generated content.',
    ],
  },
  blocks: [
    {
      type: 'cards',
      tag: 'The problem',
      h2: 'Problems we see in clinic marketing in Delhi NCR',
      items: [
        { title: 'Invisible on Google Maps', desc: 'Your clinic is two lanes away, but a chain clinic or a hospital shows up first for "dentist near me" or "skin specialist in Noida" because its Google Business Profile is complete and yours is not.' },
        { title: 'A website that doesn’t answer basics', desc: 'No list of doctors and qualifications, old timings, no map, a contact form that nobody checks. Patients leave and call the next clinic in the list.' },
        { title: 'Marketing that now breaks the rules', desc: 'Patient testimonial videos, before/after photos, "best doctor in Noida" posters and "100% cure" reels were common. Under the NMC guidelines from 6 October 2026 these can put a doctor’s registration at risk.' },
        { title: 'Agencies that promise patients', desc: 'Packages that "guarantee 100 patients a month" or charge per lead or per patient. The NMC guidelines now prohibit lead-generation and per-patient fees for promoting medical services.' },
        { title: 'No idea what is working', desc: 'Calls come from Google, WhatsApp, walk-ins and referrals, but nobody tracks which. So decisions are made on guesswork.' },
      ],
    },
    {
      type: 'cards',
      role: 'services',
      tag: 'What we do',
      h2: 'Marketing services for clinics and diagnostic centres in Noida',
      intro: 'Four services with one goal: make accurate, factual information about your clinic easy to find. Everything is about the clinic as an institution, not personal promotion of a doctor.',
      items: [
        { title: 'Clinic website design', desc: 'A fast, factual clinic website: departments and services in plain language, a doctor directory with names, qualifications and registration numbers, OPD timings, fees if you choose, map and an appointment request that reaches your front desk on WhatsApp. No superlatives.', to: '/services/clinic-website-development', cta: 'Clinic websites' },
        { title: 'Google Business Profile & healthcare SEO', desc: 'We fix your Google Business Profile — categories, services, timings, photos of the clinic, booking link — and build factual local pages so you show up for searches in Noida, Greater Noida and nearby sectors. This is how Google Maps visibility for clinics actually improves.', to: '/services/local-seo', cta: 'Local SEO' },
        { title: 'Factual announcement ads for clinics', desc: 'Facebook, Instagram and Google ads that state facts about the clinic: a health camp, a new branch, new timings, a new department or facility. No promotion of an individual doctor, no cure claims, no patient images, no discounts or offers, and no targeting by health condition.', to: '/services/meta-ads', cta: 'Ads management' },
        { title: 'Educational content', desc: 'Health-awareness posts and short videos in the clinic’s name: when to see a doctor, what a procedure involves, aftercare, myths. Reviewed and approved by your doctors before anything goes live.', to: '/services/social-media-marketing', cta: 'Social media' },
      ],
    },
    {
      type: 'prose',
      tag: 'Compliance',
      h2: 'NMC-compliant medical marketing: what changed in October 2026',
      paras: [
        'On 6 October 2026 the National Medical Commission notified its Guidelines on Ethical Advertising and Public Communication for doctors and hospitals. They cover websites, social media, WhatsApp, search listings, influencers, agencies and AI-generated content. This is how we work within them and within Google’s and Meta’s healthcare ad policies:',
      ],
      bullets: [
        'Clinics, hospitals and diagnostic centres as institutions: no personal promotion of an individual doctor',
        'Ads only for factual information: services, timings, a new branch, health camps, facilities',
        'No promotional patient testimonials, reviews or "patient story" videos, and no before-and-after images',
        'No "guaranteed cure", "100% result", "painless" or "best doctor" claims, and no comparisons with other doctors',
        'No discounts, coupons or free procedures used to attract patients',
        'No fake, paid or incentivised reviews, followers or likes — we never buy, write or "manage" reviews',
        'No AI-generated patients, doctors or results; any AI-assisted content is labelled as AI',
        'A fixed monthly fee only — never per lead, per patient, per appointment or based on results',
      ],
      after: [
        'Dentists are regulated by the Dental Council of India rather than the NMC; we apply the same careful approach to dental clinics. You approve every medical statement before it is published, and the responsibility for medical content stays with the clinic and its registered practitioners. We are a marketing agency, not lawyers, and this is not legal advice — for anything you are unsure about, check the official NMC notification or speak to a legal adviser.',
        'For a clause-by-clause summary, read our [guide to the NMC advertising guidelines 2026](/blog/nmc-advertising-guidelines-doctors-clinics).',
      ],
    },
    {
      type: 'prose',
      tag: 'Clinic websites',
      h2: 'Clinic website design that answers patients first',
      paras: [
        'A clinic website is usually opened by someone who already has a problem and wants three answers: do you treat it, when are you open, and how do I book. Good clinic website design puts those first — services and departments, OPD timings for each doctor, the map, and a one-tap call or WhatsApp button — and moves the clinic’s history further down.',
        'We build each treatment as its own plain-language page (what it is, who it is for, what to expect, how to prepare), so the site can be found for searches like “physiotherapy in Sector 50” instead of only your clinic name. Pages stay factual: no testimonials, no before/after photos, no success rates and no “best clinic” claims, in line with the NMC guidelines in force since 6 October 2026. See [clinic website development](/services/clinic-website-development) for what is included and how we quote.',
      ],
    },
    {
      type: 'prose',
      tag: 'Doctor websites',
      h2: 'Website for doctors: one profile page per doctor',
      paras: [
        'For a single doctor or a small practice, the website is really the doctor’s professional profile. Patients and referring doctors look for the same facts: qualifications, medical council registration number, specialities, where and when the doctor consults, and languages spoken. A clear, fast page with those facts — and a real photograph — earns more trust than a long biography.',
        'We give every doctor their own page with Physician schema markup, so Google and AI assistants read the details correctly, and we link it to the right branch and booking form. What we leave out matters just as much: patient reviews or testimonials on the page, comparative claims and promotional offers, which the NMC rules restrict. A doctor website can be live in two to three weeks once details and photos are ready — see [websites for doctors and clinics](/services/clinic-website-development).',
      ],
    },
    {
      type: 'prose',
      tag: 'Google Maps',
      h2: 'Google Business Profile for clinics',
      paras: [
        'Most patients find a clinic in the Google Maps “near me” results, so the Google Business Profile often matters more than the website. A complete profile — correct primary category, every department as a service, OPD hours including holidays, real photos of the clinic and an appointment link — is what makes you appear for searches like “ENT doctor near me” in Noida or Indirapuram.',
      ],
      bullets: [
        'One profile per branch, with the branch’s own phone number and hours',
        'Separate practitioner profiles only where Google’s guidelines allow them',
        'Factual posts about timings, new facilities or health camps — no offers or claims',
        'Polite, factual replies to reviews; never asking for reviews in exchange for anything',
        'Name, address and phone kept identical on the website, Practo-style directories and Maps',
      ],
    },
    {
      type: 'prose',
      tag: 'Dental clinics',
      h2: 'Dental clinics: what changes in digital marketing',
      paras: [
        'Dentists follow the Dental Council of India’s ethics regulations rather than the NMC rules, but the principles are similar: factual information, no testimonials or before/after promotion, and no claims of superiority. What does change is how patients search. Dental searches are often treatment-led — “root canal cost”, “clear aligners”, “dental implant near me” — and many patients compare two or three clinics before booking.',
        'That makes treatment pages, clear information about the process and aftercare, and a strong Google Business Profile the core of dental marketing. Equipment, sterilisation and EMI or insurance information help patients decide without any promotional claims. Short educational reels in the clinic’s name — how a root canal is done, how to care for aligners — answer common worries without discounts, patient stories or “painless guaranteed” language. We cover this in detail on [digital marketing for dental clinics](/industries/dental-clinics).',
      ],
    },
    {
      type: 'process',
      tag: 'How it works',
      h2: 'How we work with clinics: four steps',
      steps: [
        { title: 'Free audit', desc: 'We check your website, Google listing, other directory listings and what patients nearby search for. You get the findings on WhatsApp.' },
        { title: 'Strategy', desc: 'We agree which services and facilities to communicate, what we will and won’t say under NMC rules, and a fixed written monthly fee.' },
        { title: 'Build & launch', desc: 'Website fixes or a new site, Google profile clean-up, call and WhatsApp tracking, then the first educational content and announcements.' },
        { title: 'Monthly reporting', desc: 'Every month: calls, appointment requests and Google profile views, plus what we will change next. Our fee stays fixed, whatever the numbers.' },
      ],
    },
    {
      type: 'examples',
      h2: 'Sample ideas and deliverables for a clinic',
      intro: 'Here is the kind of work a clinic in Noida could expect in the first few months. All of it is factual or educational, not promotional.',
      groups: [
        {
          title: 'Announcement ads (facts only)',
          items: [
            'Health-awareness camp in a named residential society: date, time and what is checked',
            '"Now open on Sundays" or "Evening OPD till 9 pm" for working patients',
            'New physiotherapy branch in Greater Noida West: address, timings, how to book',
            'A factual search ad for a service the clinic offers, e.g. "root canal treatment Sector 50 Noida", linked to the matching service page — no claims',
          ],
        },
        {
          title: 'Website pages',
          items: [
            'One page per service: what it is, who it suits, how many sittings it usually takes, aftercare, fees if you choose',
            'A doctor directory with names, qualifications and registration numbers, exactly as on their certificates',
            '"Visiting us" page: parking, landmark directions, lift access, insurance and TPA information',
          ],
        },
        {
          title: 'Educational content',
          items: [
            'Dermatology: "Five things to tell your dermatologist at the first visit"',
            'Dental: "What happens during a root canal, step by step" (diagram, no patient photos)',
            'Physiotherapy: desk-posture tips for office workers in Noida’s IT parks',
          ],
        },
      ],
    },
    {
      type: 'faq',
      faqs: [
        ['Do you do digital marketing for doctors outside Noida?', 'Yes. We work online with doctors and clinics across India. We keep your website, Google listing and announcements factual and within NMC rules.'],
        ['Is your clinic marketing NMC compliant?', 'We plan every website, post and ad to follow the NMC Guidelines on Ethical Advertising and Public Communication that came into force on 6 October 2026, as well as Google’s and Meta’s healthcare ad policies. That means factual information about the clinic as an institution, no personal promotion of individual doctors, no promotional testimonials, no before-and-after images, no guaranteed results and no paid or fake reviews, and you approve all medical content before it goes live. This is our working practice, not legal advice: the guidelines are interpreted by the NMC and state medical councils, so for specific questions please check the official notification or consult a legal adviser.'],
        ['How do you charge clinics?', 'A fixed monthly fee, agreed in writing before work starts. We never charge per lead, per patient, per appointment or based on results — the NMC guidelines prohibit lead-generation and per-patient fees for promoting medical services. Any ad budget is paid directly to Google or Meta.'],
        ['Can you guarantee a certain number of patients?', 'No, and you should be careful with anyone who does. We can promise accurate information, clear tracking of calls, WhatsApp messages and appointment requests, and honest monthly reporting.'],
        ['How do I rank my clinic higher on Google Maps in Noida?', 'Google Maps visibility for clinics mostly depends on a complete and accurate Google Business Profile, the right primary category, your distance from the person searching and a website that clearly lists your services and location. We fix what is under your control; nobody can buy a higher Maps position.'],
        ['Can we still ask patients for Google reviews?', 'The NMC guidelines (Explanation V) say doctors should not request or share patient reviews or testimonials for professional promotion on social media, and nobody may buy or manipulate reviews. So we don’t run review-request campaigns. We can help you reply politely to reviews patients leave on their own, without disclosing any medical details.'],
        ['Do you work with dental, dermatology and diagnostic centres?', 'Yes. We work with clinics, dental clinics, dermatology and hair clinics, physiotherapy centres, small hospitals and diagnostic labs in Noida, Greater Noida, Delhi and Ghaziabad. See also our pages for [dental clinics](/industries/dental-clinics) and [skin, hair & aesthetic clinics](/industries/skin-hair-clinics).'],
        ['What kind of ads can a clinic run?', 'Only factual announcements about the clinic: services, timings, a new branch, a health camp or a new facility. Google search ads suit services people actively look for; Meta ads suit local announcements. No offers, claims or doctor promotion.'],
        ['How much does a clinic website cost?', 'It depends on the number of departments, doctors and features like online booking. Our guide on [clinic website cost in India](/blog/doctor-clinic-website-cost-india) explains typical market ranges; after the free audit we give you a fixed written quote.'],
      ],
    },
    {
      type: 'links',
      h2: 'Related services and guides',
      links: [
        { to: '/services/clinic-website-development', label: 'Website design for clinics' },
        { to: '/services/local-seo', label: 'Google Business Profile & local SEO' },
        { to: '/services/meta-ads', label: 'Ads management (factual announcements)' },
        { to: '/locations/noida/seo', label: 'SEO company in Noida' },
        { to: '/blog/nmc-advertising-guidelines-doctors-clinics', label: 'NMC advertising guidelines 2026: what you can post' },
        { to: '/blog/get-more-patients-clinic-online', label: 'How clinics get found online (NMC-safe)' },
        { to: '/blog/google-business-profile-guide', label: 'Google Business Profile guide' },
      ],
    },
  ],
  answer: {
    q: 'How does digital marketing for doctors in Noida work under the 2026 NMC rules?',
    a: 'Digital marketing for doctors and clinics in Noida now has to follow the NMC Guidelines on Ethical Advertising and Public Communication, in force from 6 October 2026. Orizova Digital works with clinics, hospitals and diagnostic centres as institutions: a factual website, an accurate Google Business Profile, educational content and factual announcement ads, with no doctor self-promotion, testimonials, before/after images, guaranteed results or fake reviews, on a fixed monthly fee.',
  },
};

export default clinics;
