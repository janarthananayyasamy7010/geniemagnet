export const defaultSettings = {
  brandName: 'Geniemagnet',
  tagline: 'AI consulting, systems and growth for owner-led brands',
  description:
    'Geniemagnet is an AI consulting and growth firm. We audit your business, automate its workflows, build CRM, LMS and WhatsApp systems, and grow demand with creative-led Meta ads. Serving coaches, consultants and founders in India and worldwide.',
  legalName: 'Geniemagnet',
  founder: 'Janarthanan A.',
  foundedYear: '2018',
  founderPhoto: '',
  announcement: 'AI Audit sessions are now open to international clients.',
  announcementLink: '/consultation',

  colorBlue: '#039FFF',
  colorRed: '#C1202A',
  colorGold: '#B08A3E',
  colorInk: '#0B1B2E',
  colorPaper: '#F7F8FA',

  email: 'support@geniemagnet.com',
  phone: '+91 98942 63690',
  whatsapp: '919894263690',
  addressLine: '2nd Floor, 92/2, Ramakrishna Nagar, Aapakudal',
  city: 'Erode',
  region: 'Tamil Nadu',
  postalCode: '638315',
  country: 'India',
  mapsUrl: 'https://maps.google.com/?q=Geniemagnet+Erode',
  hours: 'Mon–Sat, 10:00–19:00 IST',

  instagram: 'https://www.instagram.com/genie_magnet/',
  instagramHandle: 'genie_magnet',
  facebook: '',
  linkedin: '',
  youtube: '',
  justdial: '',

  consultTitle: 'The AI Audit Session',
  consultFeeINR: '₹15,000',
  consultFeeUSD: '$299',
  consultDuration: '90 minutes, online',
  razorpayLink: '',
  stripeLink: '',
  calendarLink: '',
  platformName: 'GenieConnect',
  platformUrl: 'https://genieconnect.in',
  financeName: 'Kanakapulli',
  financeUrl: 'https://kanakapulli.in',
  googleRating: '5.0',
  googleReviewsUrl: '',
  consultCredit: 'The full fee is credited to your first engagement if you work with us within 30 days.',

  goneUrls: [] as string[],
  redirects: [] as string[],
  ga4: '',
  metaPixel: '',
  gscVerification: '',
  bingVerification: '',
};
export type Settings = typeof defaultSettings;

export const defaultHome = {
  layoutVersion: 2,
  heroKicker: 'AI consulting & growth for founder-led brands',
  heroTitle: 'Build a business that *runs without you.*',
  heroSubtitle:
    'We audit how your company works, rebuild it with AI and automation, build your personal brand, and keep demand flowing with video-led Meta ads. For founders, doctors, coaches and CEOs across Tamil Nadu, India and the Tamil world.',
  heroPrimaryCta: 'Book your AI audit',
  heroPrimaryHref: '/consultation',
  heroSecondaryCta: 'See what we build',
  heroSecondaryHref: '/services',
  heroResults: [
    'Leads answered in seconds',
    'Follow-ups on autopilot',
    'Ads that keep compounding',
    'Owner-independent operations',
    'Every number on one dashboard',
    'Content shot in-house',
  ],
  stats: [
    { value: '2018', label: 'Building brands since' },
    { value: '5.0★', label: 'Rated on Google' },
    { value: '6', label: 'AI & growth services' },
    { value: '24/7', label: 'AI systems at work for clients' },
  ],
  proofPoints: ['Tamil Nadu', 'India', 'Singapore', 'Malaysia', 'UAE', 'UK', 'USA', 'Canada'],

  logosTitle: 'Trusted by founders and brands',

  statementText: 'Most companies are capped at the owner’s calendar. Every lead, every approval and every follow-up runs through one person. We fix that in the right order — *audit, systems, then demand* — until the business runs without you.',
  bigMarqueeRows: ['Audit, Automate, Amplify', 'AI, Authority, Ads'],

  searchTitle: 'What do you want to *grow?*',

  howTitle: 'How it *works*',
  howIntro: 'Three core services, one way of working: diagnose first, build properly, then keep improving every month.',

  tamilTitle: 'Tamil-first. *Worldwide.*',
  tamilBody: 'Most of our clients speak to Tamil audiences — and so do we. We script, shoot and run campaigns in Tamil, English or the natural mix your customers actually speak. From Erode, Chennai, Coimbatore and Madurai to Tamil communities in Singapore, Malaysia, Dubai, London, Toronto and Sydney, Tamil-speaking founders and professionals choose us because we understand their audience.',
  tamilLine: 'தமிழில் பேசுவோம். உலகம் முழுவதும் வளர்வோம்.',
  tamilPlaces: ['Chennai', 'Coimbatore', 'Madurai', 'Erode', 'Tiruchirappalli', 'Salem', 'Tiruppur', 'Singapore', 'Kuala Lumpur', 'Dubai', 'London', 'Toronto', 'New Jersey', 'Sydney', 'Colombo'],

  toolsTitle: 'Software we build on and *recommend*',
  toolsIntro: 'We do not stitch together a dozen subscriptions. Most of what we build runs on our own platform.',

  pillarsTitle: 'We *specialise* in',
  pillars: [
    { icon: 'brain', title: 'AI consulting & automation', text: 'We audit your business and install AI assistants, CRM and workflows so the company runs on systems — not on you.', href: '/services/ai-consulting' },
    { icon: 'crown', title: 'Authority & personal branding', text: 'A 6-month programme with around 15 reels a month, in Tamil and English, for leaders who want to be the obvious name in their field.', href: '/services/authority-marketing-personal-branding' },
    { icon: 'play', title: 'Video ads across Tamil Nadu', text: 'Our in-house crew shoots Tamil video creatives that power your Facebook and Instagram campaigns — and keeps shooting what works.', href: '/services/meta-ads-creative-production' },
  ],

  methodTitle: 'The *5A Genie Method*',
  methodIntro: 'Every engagement follows the same five stages. You always know where we are and what comes next.',
  methodSteps: [
    { title: 'Audit', text: 'We study your sales, delivery, team, tools and numbers, then hand you a written diagnosis and a priced roadmap.' },
    { title: 'Architect', text: 'We design the target operating system — what goes to AI, what goes to software, what stays with people.' },
    { title: 'Automate', text: 'CRM, WhatsApp flows, AI assistants, LMS and dashboards are built, connected and handed over with SOPs.' },
    { title: 'Amplify', text: 'Our creative team shoots, edits and launches Meta campaigns that feed the new system with qualified demand.' },
    { title: 'Advise', text: 'Monthly founder reviews. We tune the machine, retire what is not working and plan the next quarter.' },
  ],

  servicesTitle: 'Everything you need to *scale*',
  servicesIntro: 'High-ticket AI consulting at the top. Proven growth services in the middle. Essential tools for MSMEs at the base — because every large company was once a small one.',

  milestonesTitle: 'Milestones we have *delivered*',
  milestones: [] as { value: string; label: string }[],

  engineTitle: 'Content that *sells*, shot by our own crew',
  engineBody:
    'Most agencies run ads on stock images. We run them on content we shoot — founders on camera, products in use, real customers. Every week the data shows which hook worked, and we go back out and shoot more of it.',
  engineSteps: ['Shoot', 'Post', 'Launch', 'Learn', 'Reshoot'],
  reelsTitle: 'Straight from our *camera*',
  reelsIntro: 'The latest reels from @genie_magnet — the same creative that powers our clients’ campaigns.',

  differenceTitle: 'The Geniemagnet *difference*',
  differences: [
    { icon: 'eye', title: 'Audit before action', text: 'We diagnose before we prescribe. No tool is installed until we know it will pay back.' },
    { icon: 'user', title: 'Founder-led', text: 'Every engagement is shaped by our founder’s A.T.T.R.A.C.T. and MOMM frameworks.' },
    { icon: 'camera', title: 'In-house creative team', text: 'Scripts, shoots and edits happen under one roof, so creative never runs dry.' },
    { icon: 'bolt', title: 'AI-first systems', text: 'Assistants, automations and dashboards that keep working when you log off.' },
    { icon: 'target', title: 'Measured on results', text: 'Leads, conversion, revenue and hours saved — reported in plain numbers.' },
    { icon: 'globe', title: 'India and worldwide', text: 'From Erode to Dubai, London and New York, delivered online across time zones.' },
  ],

  testimonialsTitle: 'What our *clients* say',

  founderTitle: 'I’m Janarthanan. I started Geniemagnet to give owners their *freedom* back.',
  founderBody:
    'I founded Geniemagnet in Erode in 2018 to give owner-led businesses the marketing and systems usually reserved for large companies. Today I coach business owners, coaches and consultants, and every engagement runs on the **A.T.T.R.A.C.T. Framework** and the **Magnetic Online Marketing Model (MOMM)**.\n\nI work by three values — family, freedom and service — and I build businesses that give their owners the same.',

  consultHeadline: 'Strategy is paid for. That is why it *gets used.*',
  consultBody:
    'We do not run free discovery calls. The AI Audit Session is a working session with a senior consultant: we review your business, show you where AI and automation will pay back first, and leave you with a written action plan — whether or not you hire us.',

  msmeTitle: 'Our mission starts with *MSMEs*',
  msmeBody:
    'Websites, WhatsApp automation and CRM setups for small businesses are priced to be accessible. They are how we keep our promise to empower MSMEs.',

  faqTitle: 'Questions founders *ask us*',
  journalTitle: 'Insights',

  finalCtaTitle: 'Ready to build a business that *runs without you?*',
  finalCtaBody: 'Start with the AI Audit Session. One working session, a written action plan, and a clear answer on what to fix first.',

  thesisTitle: 'Most companies are capped at the owner’s calendar.',
  thesisBody: '',

  sectionOrder: ['search', 'logos', 'statement', 'pillars', 'howitworks', 'method', 'tamil', 'services', 'milestones', 'engine', 'bigmarquee', 'difference', 'tools', 'results', 'founder', 'consult', 'faq', 'journal', 'finalcta'],

  seoTitle: 'Geniemagnet — AI Consulting, Automation & Growth for Coaches and Founders',
  seoDescription:
    'AI consulting agency for coaches, consultants and founder-led brands. Business audits, AI automation, CRM, LMS, WhatsApp automation and video-led Meta ads. India and international.',
};
export type Home = typeof defaultHome;
