export type FieldType =
  | 'text' | 'textarea' | 'markdown' | 'number' | 'url' | 'image' | 'select'
  | 'list' | 'repeater' | 'boolean' | 'color' | 'datetime';

export type Field = {
  name: string;
  label: string;
  type: FieldType;
  help?: string;
  options?: string[];
  fields?: Field[];
  group?: string;
  placeholder?: string;
};

export type CollectionDef = {
  key: string;
  label: string;
  singular: string;
  titleField: string;
  fields: Field[];
  hasStatus?: boolean;
  publicPath?: (slug: string) => string;
  description?: string;
};

const seo: Field[] = [
  { name: 'keyword', label: 'Focus keyword', type: 'text', group: 'SEO', help: 'The main search phrase this page should rank for.' },
  { name: 'seoTitle', label: 'SEO title', type: 'text', group: 'SEO', help: '50–60 characters. Shown in Google results.' },
  { name: 'seoDescription', label: 'Meta description', type: 'textarea', group: 'SEO', help: '120–160 characters.' },
];

export const settingsFields: Field[] = [
  { name: 'brandName', label: 'Brand name', type: 'text', group: 'Brand' },
  { name: 'tagline', label: 'Tagline', type: 'text', group: 'Brand' },
  { name: 'description', label: 'Default meta description', type: 'textarea', group: 'Brand' },
  { name: 'legalName', label: 'Legal business name (exactly as on your Razorpay / GST account)', type: 'text', group: 'Brand', help: 'Shown in every policy page as the operator of the website.' },
  { name: 'founder', label: 'Founder name (also listed as grievance officer)', type: 'text', group: 'Brand' },
  { name: 'foundedYear', label: 'Founded year', type: 'text', group: 'Brand' },
  { name: 'founderPhoto', label: 'Founder photo', type: 'image', group: 'Brand' },
  { name: 'announcement', label: 'Top bar announcement (leave empty to hide)', type: 'text', group: 'Brand' },
  { name: 'announcementLink', label: 'Announcement link', type: 'url', group: 'Brand' },

  { name: 'colorBlue', label: 'Genie blue', type: 'color', group: 'Design colours' },
  { name: 'colorRed', label: 'Magnet red', type: 'color', group: 'Design colours' },
  { name: 'colorGold', label: 'Premium gold', type: 'color', group: 'Design colours' },
  { name: 'colorInk', label: 'Ink (text / dark panels)', type: 'color', group: 'Design colours' },
  { name: 'colorPaper', label: 'Page background', type: 'color', group: 'Design colours' },

  { name: 'email', label: 'Email', type: 'text', group: 'Contact' },
  { name: 'phone', label: 'Phone', type: 'text', group: 'Contact' },
  { name: 'whatsapp', label: 'WhatsApp number (with country code, digits only)', type: 'text', group: 'Contact' },
  { name: 'addressLine', label: 'Street address', type: 'text', group: 'Contact' },
  { name: 'city', label: 'City', type: 'text', group: 'Contact' },
  { name: 'region', label: 'State', type: 'text', group: 'Contact' },
  { name: 'postalCode', label: 'PIN code', type: 'text', group: 'Contact' },
  { name: 'country', label: 'Country', type: 'text', group: 'Contact' },
  { name: 'mapsUrl', label: 'Google Maps link', type: 'url', group: 'Contact' },
  { name: 'hours', label: 'Working hours', type: 'text', group: 'Contact' },

  { name: 'instagram', label: 'Instagram URL', type: 'url', group: 'Social' },
  { name: 'instagramHandle', label: 'Instagram username (for reels)', type: 'text', group: 'Social', help: 'Reels load automatically from this account after you use Connect Instagram.' },
  { name: 'facebook', label: 'Facebook URL', type: 'url', group: 'Social' },
  { name: 'linkedin', label: 'LinkedIn URL', type: 'url', group: 'Social' },
  { name: 'youtube', label: 'YouTube URL', type: 'url', group: 'Social' },
  { name: 'justdial', label: 'Justdial URL', type: 'url', group: 'Social' },

  { name: 'consultTitle', label: 'Paid session name', type: 'text', group: 'Paid consultation' },
  { name: 'consultFeeINR', label: 'Fee (India)', type: 'text', group: 'Paid consultation', placeholder: '₹15,000' },
  { name: 'consultFeeUSD', label: 'Fee (international)', type: 'text', group: 'Paid consultation', placeholder: '$299' },
  { name: 'consultDuration', label: 'Session length', type: 'text', group: 'Paid consultation' },
  { name: 'razorpayLink', label: 'Razorpay payment link (India)', type: 'url', group: 'Paid consultation' },
  { name: 'stripeLink', label: 'Stripe / PayPal payment link (international)', type: 'url', group: 'Paid consultation' },
  { name: 'calendarLink', label: 'Booking calendar link (Calendly / Cal.com)', type: 'url', group: 'Paid consultation' },
  { name: 'googleRating', label: 'Google rating', type: 'text', group: 'Contact' },
  { name: 'googleReviewsUrl', label: 'Google reviews link', type: 'url', group: 'Contact' },
  { name: 'consultCredit', label: 'Fee credit note', type: 'text', group: 'Paid consultation' },

  { name: 'platformName', label: 'Our software platform (LMS, CRM, automation)', type: 'text', group: 'Software we use & recommend' },
  { name: 'platformUrl', label: 'Platform website', type: 'url', group: 'Software we use & recommend' },
  { name: 'financeName', label: 'Recommended personal finance tool', type: 'text', group: 'Software we use & recommend' },
  { name: 'financeUrl', label: 'Personal finance tool website', type: 'url', group: 'Software we use & recommend' },

  { name: 'goneUrls', label: 'Old URLs to remove from Google (one per line)', type: 'list', group: 'Old URLs & redirects',
    help: 'Paste spam or deleted URLs from Search Console. They answer “gone” so Google drops them. Use * at the end for a whole folder, e.g. /old-blog/*' },
  { name: 'redirects', label: 'Redirects (one per line: /old-page -> /new-page)', type: 'list', group: 'Old URLs & redirects',
    help: 'For real pages from the old site that people still visit or link to.' },
  { name: 'ga4', label: 'Google Analytics 4 ID (G-XXXX)', type: 'text', group: 'Tracking & search' },
  { name: 'metaPixel', label: 'Meta Pixel ID', type: 'text', group: 'Tracking & search' },
  { name: 'gscVerification', label: 'Google Search Console verification code', type: 'text', group: 'Tracking & search' },
  { name: 'bingVerification', label: 'Bing Webmaster verification code', type: 'text', group: 'Tracking & search' },
];

const iconOpts = ['brain', 'crown', 'play', 'chart', 'chat', 'book', 'globe', 'eye', 'user', 'camera', 'bolt', 'target', 'shield', 'star', 'store'];
const emph = 'Wrap words in *asterisks* to show them in gold italic.';

export const homeFields: Field[] = [
  { name: 'heroKicker', label: 'Small line above the headline', type: 'text', group: 'Hero' },
  { name: 'heroTitle', label: 'Headline', type: 'textarea', group: 'Hero', help: emph },
  { name: 'heroSubtitle', label: 'Sub-headline', type: 'textarea', group: 'Hero' },
  { name: 'heroPrimaryCta', label: 'Main button text', type: 'text', group: 'Hero' },
  { name: 'heroPrimaryHref', label: 'Main button link', type: 'text', group: 'Hero' },
  { name: 'heroSecondaryCta', label: 'Second button text', type: 'text', group: 'Hero' },
  { name: 'heroSecondaryHref', label: 'Second button link', type: 'text', group: 'Hero' },
  { name: 'heroResults', label: 'Results floating around the 3D genie', type: 'list', group: 'Hero', help: 'Short phrases (under 32 characters). Up to 6 show on desktop, 4 on phones. Real client numbers work best, e.g. “3× leads in 60 days”.' },
  { name: 'stats', label: 'Counters under the hero', type: 'repeater', group: 'Hero', help: 'Numbers count up on screen. Use real figures: clients served, videos produced, ad spend managed.', fields: [
    { name: 'value', label: 'Number', type: 'text', placeholder: '150+' },
    { name: 'label', label: 'Label', type: 'text' },
  ] },
  { name: 'proofPoints', label: 'Countries we serve (shown in the hero)', type: 'list', group: 'Hero' },

  { name: 'searchTitle', label: 'Search box title', type: 'text', group: 'Search', help: emph },
  { name: 'howTitle', label: 'Title', type: 'text', group: 'How it works', help: 'Steps come from each service page (Services → How it works). ' + emph },
  { name: 'howIntro', label: 'Intro', type: 'textarea', group: 'How it works' },
  { name: 'tamilTitle', label: 'Title', type: 'text', group: 'Tamil-first', help: emph },
  { name: 'tamilBody', label: 'Text', type: 'textarea', group: 'Tamil-first' },
  { name: 'tamilLine', label: 'Line in Tamil', type: 'text', group: 'Tamil-first' },
  { name: 'tamilPlaces', label: 'Places (scroll past as a ticker)', type: 'list', group: 'Tamil-first' },
  { name: 'toolsTitle', label: 'Title', type: 'text', group: 'Software we use', help: 'Names and links come from Settings → Software we use & recommend. ' + emph },
  { name: 'toolsIntro', label: 'Intro', type: 'textarea', group: 'Software we use' },
  { name: 'statementText', label: 'Big statement (words light up as visitors scroll)', type: 'textarea', group: 'Statement', help: emph },
  { name: 'bigMarqueeRows', label: 'Giant sliding words — one row per line, words separated by commas', type: 'list', group: 'Statement' },

  { name: 'logosTitle', label: 'Client logos title', type: 'text', group: 'Client logos', help: 'Add the logos themselves under Website → Client logos.' },

  { name: 'pillarsTitle', label: 'Title', type: 'text', group: 'We specialise in', help: emph },
  { name: 'pillars', label: 'Specialities', type: 'repeater', group: 'We specialise in', fields: [
    { name: 'icon', label: 'Icon', type: 'select', options: iconOpts },
    { name: 'title', label: 'Title', type: 'text' },
    { name: 'text', label: 'Text', type: 'textarea' },
    { name: 'href', label: 'Link', type: 'text' },
  ] },

  { name: 'methodTitle', label: 'Title', type: 'text', group: 'Method', help: emph },
  { name: 'methodIntro', label: 'Intro', type: 'textarea', group: 'Method' },
  { name: 'methodSteps', label: 'Steps', type: 'repeater', group: 'Method', fields: [
    { name: 'title', label: 'Step', type: 'text' },
    { name: 'text', label: 'Description', type: 'textarea' },
  ] },

  { name: 'servicesTitle', label: 'Title', type: 'text', group: 'Services', help: emph },
  { name: 'servicesIntro', label: 'Intro', type: 'textarea', group: 'Services' },

  { name: 'milestonesTitle', label: 'Title', type: 'text', group: 'Milestones', help: emph },
  { name: 'milestones', label: 'Milestones (section hides until you add one)', type: 'repeater', group: 'Milestones', fields: [
    { name: 'value', label: 'Number', type: 'text', placeholder: '300%' },
    { name: 'label', label: 'What it means', type: 'text', placeholder: 'Revenue growth for a Coimbatore D2C brand' },
  ] },

  { name: 'engineTitle', label: 'Title', type: 'text', group: 'Creative engine & reels', help: emph },
  { name: 'engineBody', label: 'Text', type: 'textarea', group: 'Creative engine & reels' },
  { name: 'engineSteps', label: 'Loop stages', type: 'list', group: 'Creative engine & reels' },
  { name: 'reelsTitle', label: 'Reels title', type: 'text', group: 'Creative engine & reels', help: emph },
  { name: 'reelsIntro', label: 'Reels intro', type: 'textarea', group: 'Creative engine & reels' },

  { name: 'differenceTitle', label: 'Title', type: 'text', group: 'Why Geniemagnet', help: emph },
  { name: 'differences', label: 'Reasons', type: 'repeater', group: 'Why Geniemagnet', fields: [
    { name: 'icon', label: 'Icon', type: 'select', options: iconOpts },
    { name: 'title', label: 'Title', type: 'text' },
    { name: 'text', label: 'Text', type: 'textarea' },
  ] },

  { name: 'testimonialsTitle', label: 'Testimonials title', type: 'text', group: 'Results', help: emph },

  { name: 'founderTitle', label: 'Title', type: 'textarea', group: 'Founder', help: emph },
  { name: 'founderBody', label: 'Text', type: 'markdown', group: 'Founder' },

  { name: 'consultHeadline', label: 'Title', type: 'text', group: 'Paid consultation band', help: emph },
  { name: 'consultBody', label: 'Text', type: 'textarea', group: 'Paid consultation band' },

  { name: 'faqTitle', label: 'FAQ title', type: 'text', group: 'FAQ & insights', help: emph },
  { name: 'journalTitle', label: 'Insights title', type: 'text', group: 'FAQ & insights' },

  { name: 'finalCtaTitle', label: 'Title', type: 'text', group: 'Closing call to action', help: emph },
  { name: 'finalCtaBody', label: 'Text', type: 'textarea', group: 'Closing call to action' },

  { name: 'sectionOrder', label: 'Section order (remove a line to hide it)', type: 'list', group: 'Layout',
    help: 'Available: search, logos, statement, pillars, howitworks, method, tamil, services, milestones, engine, bigmarquee, difference, tools, results, msme, founder, consult, faq, journal, finalcta' },

  { name: 'seoTitle', label: 'SEO title', type: 'text', group: 'SEO' },
  { name: 'seoDescription', label: 'Meta description', type: 'textarea', group: 'SEO' },
];

export const collections: CollectionDef[] = [
  {
    key: 'services', label: 'Services', singular: 'service', titleField: 'title', hasStatus: true,
    publicPath: (s) => `/services/${s}`,
    fields: [
      { name: 'title', label: 'Title', type: 'text' },
      { name: 'slug', label: 'URL slug', type: 'text' },
      { name: 'tier', label: 'Tier', type: 'select', options: ['Flagship', 'Growth', 'Essentials'] },
      { name: 'tagline', label: 'One-line promise', type: 'text' },
      { name: 'summary', label: 'Summary', type: 'textarea' },
      { name: 'priceNote', label: 'Price note', type: 'text', help: 'e.g. "From ₹49,000" or "By application"' },
      { name: 'features', label: 'What is included', type: 'list' },
      { name: 'outcomes', label: 'Outcomes', type: 'list' },
      { name: 'steps', label: 'How it works (steps)', type: 'repeater', fields: [
        { name: 'title', label: 'Step', type: 'text' },
        { name: 'text', label: 'Description', type: 'textarea' },
      ] },
      { name: 'body', label: 'Page content', type: 'markdown' },
      { name: 'order', label: 'Order', type: 'number' },
      ...seo,
    ],
  },
  {
    key: 'pages', label: 'Pages', singular: 'page', titleField: 'title', hasStatus: true,
    publicPath: (s) => `/${s}`,
    description: 'Landing pages, international pages and legal policies.',
    fields: [
      { name: 'title', label: 'Title', type: 'text' },
      { name: 'slug', label: 'URL slug', type: 'text' },
      { name: 'kind', label: 'Type', type: 'select', options: ['landing', 'legal', 'standard'] },
      { name: 'intro', label: 'Intro', type: 'textarea' },
      { name: 'body', label: 'Content', type: 'markdown' },
      { name: 'ctaText', label: 'Button text', type: 'text' },
      { name: 'ctaHref', label: 'Button link', type: 'text' },
      ...seo,
    ],
  },
  {
    key: 'reels', label: 'Instagram reels', singular: 'reel', titleField: 'title', hasStatus: true,
    description: 'Reels load automatically from your Instagram once Meta is connected. Add links here to pin specific reels, or to show reels before Meta is connected.',
    fields: [
      { name: 'title', label: 'Internal name', type: 'text' },
      { name: 'url', label: 'Instagram post / reel URL', type: 'url', placeholder: 'https://www.instagram.com/reel/...' },
      { name: 'order', label: 'Order', type: 'number' },
    ],
  },
  {
    key: 'cases', label: 'Case studies', singular: 'case study', titleField: 'title', hasStatus: true,
    publicPath: () => `/work`,
    fields: [
      { name: 'title', label: 'Headline result', type: 'text', help: 'e.g. "3.4× leads in 60 days for a Coimbatore furniture brand"' },
      { name: 'client', label: 'Client', type: 'text' },
      { name: 'industry', label: 'Industry', type: 'text' },
      { name: 'image', label: 'Image', type: 'image' },
      { name: 'challenge', label: 'Challenge', type: 'textarea' },
      { name: 'solution', label: 'What we did', type: 'textarea' },
      { name: 'results', label: 'Results', type: 'list' },
      { name: 'order', label: 'Order', type: 'number' },
    ],
  },
  {
    key: 'logos', label: 'Client logos', singular: 'logo', titleField: 'name', hasStatus: true,
    description: 'Logos of brands you have worked with. They scroll across the homepage. Transparent PNG or SVG works best.',
    fields: [
      { name: 'name', label: 'Brand name', type: 'text' },
      { name: 'image', label: 'Logo', type: 'image' },
      { name: 'order', label: 'Order', type: 'number' },
    ],
  },
  {
    key: 'testimonials', label: 'Testimonials', singular: 'testimonial', titleField: 'name', hasStatus: true,
    description: 'Real words from real clients. Ask permission before publishing.',
    fields: [
      { name: 'name', label: 'Name', type: 'text' },
      { name: 'role', label: 'Role & company', type: 'text' },
      { name: 'quote', label: 'Quote', type: 'textarea' },
      { name: 'photo', label: 'Photo', type: 'image' },
      { name: 'order', label: 'Order', type: 'number' },
    ],
  },
  {
    key: 'faqs', label: 'FAQs', singular: 'FAQ', titleField: 'question', hasStatus: true,
    fields: [
      { name: 'question', label: 'Question', type: 'text' },
      { name: 'answer', label: 'Answer', type: 'textarea' },
      { name: 'page', label: 'Show on', type: 'select', options: ['home', 'consultation', 'both'] },
      { name: 'order', label: 'Order', type: 'number' },
    ],
  },
];

export const collectionMap = Object.fromEntries(collections.map((c) => [c.key, c]));

export const socialPlatforms = ['Instagram', 'Facebook', 'LinkedIn', 'YouTube', 'X', 'WhatsApp Status'] as const;
export const socialFormats = ['Reel', 'Carousel', 'Single image', 'Story', 'Text post', 'Video'] as const;
