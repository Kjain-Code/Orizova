// Blog posts added 12 Dec 2026.
// NMC post: written from the text of NMC Public Notice No. R-13014/01/2024-Ethics
// dated 06/10/2026 (clause numbers refer to its annexed Guidelines). Factual
// summary only — not legal advice. Re-check if NMC issues clarifications (cl. 12).

const NMC_NOTICES = 'https://nmc.org.in/circulars-notices-nmc';
const NMC_PDF = 'https://medicaldialogues.in/pdf_upload/2026/10/07/nmc-guidelines-on-ethical-advertising-and-public-communication-478642.pdf';

const postsI = [
  /* ------------------------------------------------------------------ */
  {
    slug: 'nmc-advertising-guidelines-doctors-clinics',
    title: 'NMC Advertising Guidelines 2026: What Doctors & Clinics Can (and Can’t) Post Online',
    category: 'Industries',
    date: '2026-12-12',
    readMins: 10,
    chips: ['Clinics', '10 min read', 'NMC', 'Compliance'],
    excerpt: 'A plain-English guide to the NMC Guidelines on Ethical Advertising and Public Communication (in force from 6 October 2026): what doctors and clinics may post, what is now prohibited, AI content, agencies, penalties and a practical checklist.',
    intro: [
      'On 6 October 2026 the National Medical Commission (NMC) issued its Guidelines on Ethical Advertising and Public Communication by hospitals, medical institutions and Registered Medical Practitioners. They came into force immediately, and they apply to almost everything a doctor or clinic publishes: the website, Google listing, Instagram reels, WhatsApp broadcasts, YouTube videos, paid ads and even AI-generated posts.',
      'This guide explains what they allow and prohibit, with clause numbers so you can check the original, and ends with a practical checklist for your clinic.',
    ],
    sections: [
      {
        h2: 'The guidelines in brief',
        paras: [
          'They were issued as NMC Public Notice No. R-13014/01/2024-Ethics, dated 6 October 2026, and are read with the Indian Medical Council (Professional Conduct, Etiquette and Ethics) Regulations, 2002 and the NMC Act, 2019.',
          'They cover two groups: **Registered Medical Practitioners (RMPs)** and **hospitals / medical institutions** (clinical establishments). [Dental clinics](/industries/dental-clinics) follow their own council’s rules, while [skin and hair clinics](/industries/skin-hair-clinics) come under these guidelines when run by registered doctors. For hospitals, the applicable Clinical Establishments Act or state law prevails if there is a conflict (cl. 4.3).',
        ],
        bullets: [
          'Goal: keep healthcare communication factual, verifiable and non-commercial',
          'Covers print, TV, radio, websites, blogs, social media, WhatsApp and Telegram, podcasts, influencers, sponsored posts, online healthcare platforms and AI-generated promotion (cl. 3.5)',
          'Using an agency, platform or influencer does not shift responsibility away from the doctor or hospital (cl. 4.4)',
          'Government public-health campaigns are exempt (Explanation to cl. 7.3)',
        ],
        after: [`You can read the [full notice (copy hosted by Medical Dialogues)](${NMC_PDF}) or check the [NMC circulars and public notices page](${NMC_NOTICES}) for the official version and any later clarifications.`],
      },
      {
        h2: 'What counts as “advertising” now',
        paras: [
          'The definition is wide. Any communication that directly or indirectly promotes a doctor’s or hospital’s services, reputation, skills, qualifications, achievements or facilities is an advertisement, in any medium (cl. 3.2). Digital, sponsored, targeted, influencer-led, search-engine, platform-based and AI-assisted content counts as advertising whenever it has a promotional character.',
          'Two things are carved out. General information shared with the public without promotional or commercial intent is not treated as advertising (Explanation I). And information about equipment, technology or diagnostic facilities can be shared as facts, as long as it makes no claims of superiority, guaranteed accuracy or guaranteed outcomes (Explanation II).',
        ],
      },
      {
        h2: 'What doctors and clinics can post',
        table: {
          even: true,
          caption: 'Allowed vs not allowed under the NMC guidelines (summary — check the clause for the exact wording)',
          head: ['Generally allowed', 'Not allowed'],
          rows: [
            ['Name, qualifications, registration status and SMC/NMR registration number', 'Patient testimonials, reviews or endorsements used for promotion'],
            ['Clinic name, address, contact details, timings, departments, facilities, services', '“Before and after” photos and promotional case results'],
            ['Factual, transparent fees and charges', '“Guaranteed cure”, “100% success”, “painless”, “Best doctor”, “No.1 specialist”'],
            ['Health education and awareness content that does not promote your practice', 'Fake or bought followers, likes, reviews, ratings or manipulated search rankings'],
            ['Formal announcements: starting practice, new address, absence, resumption', 'Discounts, coupons, contests or free procedures that push unnecessary care'],
            ['A hospital doctor directory with qualifications and availability', 'AI-generated promotional campaigns, fake AI patients or synthetic endorsements'],
          ],
        },
        paras: [
          'Two disclosures are now expected on electronic media. A doctor posting online should clearly show their name, qualifications, registration status and State Medical Register or National Medical Register number (Explanation III). A clinic or hospital posting online should show the names of its doctors with the same details (Explanation IV).',
          'Health awareness and educational content is allowed if it does not promote the doctor’s practice, solicit patients or get monetised through promotional marketing (cl. 5.1). Talks on TV, radio or electronic media are allowed in the doctor’s own name, without promoting the employer (cl. 8.2).',
        ],
      },
      {
        h2: 'Testimonials, patient stories and reviews',
        paras: [
          'This is the biggest change for most clinics. No doctor or hospital may solicit, buy, manipulate or publish fake, paid or misleading reviews, ratings, testimonials or endorsements. The same clause also says a doctor shall not request or share patient testimonials, recommendations, endorsements or reviews for professional promotion on social media (Explanation V).',
          'Patient consent does not fix this. The guidelines state that consent alone does not make a testimonial, promotional patient story, before-and-after depiction or success claim permissible (cl. 6.2). Celebrities, influencers, patients, employees or other third parties cannot be used to promote services through testimonials either (cl. 8.1 xi).',
        ],
        tip: {
          tone: 'warn',
          title: 'Re-think “please leave us a review” campaigns',
          text: 'Reposting patient praise, “patient story” reels and WhatsApp messages asking for reviews all sit uncomfortably with Explanation V. Replying politely to reviews patients leave on their own is different, but never disclose medical details.',
        },
      },
      {
        h2: 'Before-and-after photos and patient images',
        paras: [
          'Doctors shall not publish cases for promotion, advertise surgical results, display “before and after” photographs, publicise celebrity patients or promote personal success stories. The only exception is material published strictly for scientific or educational purposes with anonymised patient consent (cl. 8.1 v). Research case studies published in reputed medical journals are allowed (cl. 8.2 i).',
          'Patient photos, videos, records and clinical images cannot be used for advertising except where the law permits it with proper consent and safeguards (cl. 6.1). Faces, names, birthmarks and other identifying details must be hidden (cl. 6.4, 7.4), and any processing of personal data must follow the IT Act and the Digital Personal Data Protection Act, 2023 (cl. 7.6).',
        ],
      },
      {
        h2: 'Claims, comparisons, offers and fear-based marketing',
        bullets: [
          'No guarantees or exaggerations: the guidelines name phrases such as “Guaranteed cures”, “Best doctors”, “No.1 Specialist”, “100% success”, “painless treatment” and “Miracle treatment” (cl. 8.1 iii)',
          'No success rates or “number of patients treated” used as illustrative boasts (cl. 8.1 iii)',
          'No superiority words such as best, leading, most trusted, top or unmatched unless objectively verifiable with a transparent method; awards and rankings must be independently verifiable, with details disclosed (cl. 8.1 ix)',
          'No content that creates unrealistic expectations, hides risks or promotes unproven therapies (cl. 8.1 vi)',
          'No fear-based marketing or content designed to create unnecessary demand for tests or procedures (cl. 8.1 i)',
          'No discounts, limited-period offers, contests, coupons, cashbacks or free procedures that encourage unnecessary care; any fee disclosure must be factual (cl. 8.1 x)',
          'No endorsing drugs, devices or health products with your name, photo or voice (cl. 8.1 iv)',
        ],
        after: ['Hoardings and billboards may be used only for factual information such as infrastructure and facilities (cl. 5.2). Using a doctor’s photograph as self-advertisement or promotional publicity is not permitted (cl. 9.2).'],
      },
      {
        h2: 'AI-generated content',
        paras: [
          'Clause 7.2 deals with artificial intelligence directly. An AI-generated promotional campaign for commercial interest is prohibited. Any AI-generated promotional content that does comply with the guidelines must carry a source mark that explicitly says the content was made with AI.',
        ],
        bullets: [
          'AI must not be used to create misleading or unverifiable claims about diagnosis, treatment, outcomes, qualifications, patient experiences or services',
          'AI must not create or manipulate a patient’s image, voice, testimonial or clinical outcome, or produce a synthetic endorsement by a patient, doctor or anyone else',
          'Where AI-made or materially AI-altered content is used and that matters to the viewer, it must be disclosed',
          'Feeding patient information into AI tools must respect privacy and data-protection law',
        ],
        after: ['In practice: AI can help draft an educational article the doctor checks and approves, but AI avatars, AI “patients” and AI result visuals should stay out of clinic marketing. For posts that are safe, see these [30 educational post ideas for clinics](/blog/instagram-ideas-for-clinics).'],
      },
      {
        h2: 'Agencies, influencers and online platforms',
        paras: [
          'The guidelines speak to marketing agencies directly, and this matters if you work with one. A doctor or hospital remains responsible for content it authorises, commissions, sponsors or knowingly permits, even if an agency, influencer or platform published it (cl. 4.4). No one may use a third party to do indirectly what they cannot do directly (cl. 8.1 xi).',
          'Clause 8.1 (ii) also says an RMP shall not engage any third party for marketing medical services. Read with the rest of the document, which still allows factual information, education and hospital directories, the safest course is to use an agency only for compliant work: a factual website, accurate listings, educational content the doctor approves, and technical help, not promotion of the doctor. The wording is broad, so take advice from your State Medical Council or a healthcare lawyer before running paid campaigns.',
          'Commissions, referral fees and lead-generation fees linked to patients are prohibited, and agencies, influencers or platforms must not be paid per patient (cl. 8.1 vii and viii). Platforms that list doctors must not sell paid rankings (cl. 9.4).',
        ],
      },
      {
        h2: 'What happens if the guidelines are broken',
        paras: [
          'For doctors, action is taken by the State Medical Council after a show-cause notice and a reasoned order (cl. 10.2 and 10.3). The graded actions listed in cl. 10.1 are:',
        ],
        bullets: [
          'First violation: warning and mandatory ethics training',
          'Second violation: censure and a monetary penalty',
          'Third violation: suspension of registration for 3–6 months',
          'Serious violations, such as misleading cure claims, inducements or digital mass solicitation: suspension for 6–12 months',
          'Repeated violations: removal from the register for 1–3 years',
        ],
        after: ['A doctor can appeal to the Ethics & Medical Registration Board within 60 days (cl. 11.1). Hospitals and medical institutions are dealt with under the applicable Clinical Establishments Act, and a doctor who personally approved a prohibited communication can still face separate action (cl. 11.5).'],
      },
      {
        h2: 'A practical NMC checklist for clinics',
        paras: ['Go through your website, Google Business Profile, Instagram, Facebook, YouTube, WhatsApp Business catalogue and any running ads with this list:'],
        steps: [
          { title: 'Show registration details everywhere', text: 'Doctor’s name, recognised qualifications, registration status and SMC/NMR number on the website, profiles and posts.' },
          { title: 'Remove testimonials and patient stories', text: 'Take down testimonial sections, “happy patients” reels, screenshots of reviews and patient video stories used for promotion.' },
          { title: 'Delete before-and-after content', text: 'From the website, social media, ads and WhatsApp catalogues, unless it is strictly educational, anonymised and consented.' },
          { title: 'Rewrite claims', text: 'Remove “best”, “No.1”, “guaranteed”, “100%”, “painless” and success-rate boasts. Describe services and procedures factually, with risks where relevant.' },
          { title: 'Stop offer-led promotions', text: 'No discounts, free camps that work as patient funnels, coupons or contests. Show fees factually if you choose to show them.' },
          { title: 'Audit AI content', text: 'Remove AI avatars, AI patients and AI result images. Label any compliant AI-assisted content as AI-generated.' },
          { title: 'Check your agency and platform contracts', text: 'No per-patient or per-lead payments. Make sure you approve every piece of content before it goes live, because you stay responsible.' },
          { title: 'Keep consent records', text: 'For any educational use of patient material, keep specific, documented consent and anonymise the patient.' },
        ],
      },
      {
        h2: 'What about dentists and AYUSH practitioners?',
        paras: [
          'The guidelines cover doctors registered under the NMC Act and hospitals and medical institutions. Dentists are regulated by the Dental Council of India and AYUSH practitioners by their own commissions, so check the rules for your registration. The same principles are a sensible standard for any healthcare business.',
        ],
        tip: {
          tone: 'warn',
          title: 'Not legal advice',
          text: 'This article is a plain-language summary of the published guidelines for general information. It is not legal advice. The NMC may issue clarifications (cl. 12), and your State Medical Council or a healthcare lawyer is the right source for decisions about specific content or campaigns.',
        },
        after: [`Sources: [NMC Public Notice R-13014/01/2024-Ethics, 6 Oct 2026 (copy of the notice)](${NMC_PDF}) · [NMC circulars & public notices](${NMC_NOTICES}). See how we handle [NMC-compliant marketing for doctors and clinics](/industries/clinics) and [clinic website design](/services/clinic-website-development).`],
      },
    ],
    faqs: [
      ['When did the NMC advertising guidelines come into force?', 'They were issued by public notice on 6 October 2026 and came into force with immediate effect.'],
      ['Can doctors post patient testimonials if the patient agrees?', 'No. The guidelines say patient consent does not by itself make a promotional testimonial, patient story or before-and-after depiction permissible, and doctors should not request or share testimonials or reviews for promotion on social media.'],
      ['Can a clinic still have a website and Google Business Profile?', 'Yes. Factual, verifiable information such as doctors’ names, qualifications, registration numbers, services, facilities, timings, location and fees is allowed. Avoid testimonials, superiority claims and guarantees.'],
      ['Are AI-generated posts allowed for doctors?', 'AI-generated promotional campaigns for commercial interest are prohibited. Any compliant AI-generated content must carry a clear mark that it was made with AI, and AI must never be used to fake patients, endorsements or outcomes.'],
    ],
  },
];

export default postsI;
