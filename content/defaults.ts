export const defaultSettings = {
  brandName: 'Geniemagnet',
  tagline: 'AI consulting, systems and growth for owner-led brands',
  description:
    'Geniemagnet is an AI consulting and growth firm. We audit your business, automate its workflows, build CRM, LMS and WhatsApp systems, and grow demand with creative-led Meta ads. Serving coaches, consultants and founders in India and worldwide.',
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
  consultCredit: 'The full fee is credited to your first engagement if you work with us within 30 days.',

  ga4: '',
  metaPixel: '',
  gscVerification: '',
  bingVerification: '',
};
export type Settings = typeof defaultSettings;

export const defaultHome = {
  heroTitle: 'A business that runs without you is the most valuable thing you will ever build.',
  heroSubtitle:
    'Geniemagnet is an AI consulting firm for coaches, consultants and founder-led brands. We audit how your company works, rebuild it with AI and automation, and keep it full of demand with creative-led advertising.',
  heroPrimaryCta: 'Apply for an AI audit',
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
  proofPoints: [
    'Building brands from Erode since 2018',
    'In-house video and creative team',
    'Clients across India and abroad',
    '5.0 on Google',
  ],

  thesisTitle: 'Most companies are capped at the owner’s calendar.',
  thesisBody:
    'Every lead, every approval and every follow-up still runs through one person. Marketing happens in bursts. Software is bought, half-used and forgotten.\n\nWe fix that in the right order. First we study the business the way an auditor would. Then we design the systems — CRM, WhatsApp, learning platforms, AI agents — that take repeat work off your desk. Then we put demand on top of it, because a well-built machine deserves fuel.',

  methodTitle: 'How an engagement runs',
  methodIntro: 'Five stages. You always know which one we are in and what it is costing.',
  methodSteps: [
    { title: 'Audit', text: 'Two weeks inside your business: sales, delivery, team, tools and numbers. You get a written diagnosis and a priced roadmap.' },
    { title: 'Architect', text: 'We map the target operating system — which work goes to AI, which to software, which stays with people.' },
    { title: 'Automate', text: 'CRM, WhatsApp flows, AI assistants, LMS and dashboards are built, connected and handed over with SOPs.' },
    { title: 'Amplify', text: 'Our creative team shoots, edits and launches Meta campaigns that feed the new system with qualified demand.' },
    { title: 'Advise', text: 'Monthly reviews with the founder. We tune the machine, retire what is not working and plan the next quarter.' },
  ],

  servicesTitle: 'What we build',
  servicesIntro: 'High-ticket AI consulting at the top. Proven growth services in the middle. Essential tools for MSMEs at the base — because every large company was once a small one.',

  engineTitle: 'The creative engine behind our Meta ads',
  engineBody:
    'Most agencies run ads on stock images. We run them on content we shoot ourselves — founders on camera, products in use, real customers. Every week the data tells us which hook worked, and we go back out and shoot more of it. That loop is why our clients see reach compound instead of fade.',
  engineSteps: ['Shoot', 'Post', 'Launch', 'Learn', 'Reshoot'],

  reelsTitle: 'Straight from our camera',
  reelsIntro: 'The latest reels from @genie_magnet — the same creative that powers our clients’ campaigns.',

  msmeTitle: 'Our mission starts with MSMEs',
  msmeBody:
    'Websites, WhatsApp automation and CRM setups for small businesses are priced to be accessible. They are how we keep our promise to empower MSMEs — and how many of our largest clients first met us.',

  founderTitle: 'Led by Janarthanan A.',
  founderBody:
    'Janarthanan founded Geniemagnet in Erode in 2018 to give owner-led businesses the marketing and systems usually reserved for large companies. He coaches business owners, coaches and consultants, and created the **A.T.T.R.A.C.T. Framework** and the **Magnetic Online Marketing Model (MOMM)** that shape every engagement.\n\nHe works by three values — family, freedom and service — and builds businesses that give their owners the same.',

  consultHeadline: 'Strategy is paid for. That is why it gets used.',
  consultBody:
    'We do not run free discovery calls. The AI Audit Session is a working session with a senior consultant: we review your business, show you where AI and automation will pay back first, and leave you with a written action plan — whether or not you hire us.',

  sectionOrder: ['thesis', 'method', 'services', 'engine', 'reels', 'results', 'msme', 'founder', 'consult', 'faq', 'journal'],

  seoTitle: 'Geniemagnet — AI Consulting, Automation & Growth for Coaches and Founders',
  seoDescription:
    'AI consulting agency for coaches, consultants and founder-led brands. Business audits, AI automation, CRM, LMS, WhatsApp automation and creative-led Meta ads. India and international.',
};
export type Home = typeof defaultHome;
