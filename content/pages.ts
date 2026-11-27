import { landingPages } from './landing';

const updated = '28 November 2026';
const biz = '{{legalName}}, {{address}}';
const contactLine = 'Email: {{email}} · Phone: {{phone}} · Address: {{address}} · Hours: {{hours}}';

const refundCore = `## No refunds for services
Geniemagnet provides custom professional services — consulting, strategy, creative production, software setup and marketing management. Our team allocates time and starts work as soon as a payment is received. **All payments are therefore final and non-refundable**, including fees for the AI Audit Session and other consultations, retainers and programmes, project and setup fees, software licences, and shoot or production fees. This applies whether or not the full service is used, a scheduled session is attended, or a particular result is achieved.

## Payment errors are always corrected
If you were **charged twice** for the same invoice, or **money was debited but the payment failed**, write to {{email}} with the transaction ID within 7 days. After verification, the duplicate or failed amount is returned to the **original payment method within 5–7 working days**. Banks may take a few additional days to show the credit.

## If we cannot deliver
If Geniemagnet is unable to start or complete a paid service for reasons on our side, we will offer to reschedule the work or provide an equivalent service of the same value. If neither is acceptable to you, the unused portion of the fee will be refunded to the original payment method within 7 working days.

## Advertising spend
Money paid directly to Meta, Google or other platforms for advertising is governed by their own policies and cannot be refunded by us.`;

const cancelCore = `## Orders cannot be cancelled once paid
Once a payment has been made for any Geniemagnet service, the order is confirmed and work begins. **Paid orders cannot be cancelled**, and no refund or credit is issued for unused portions of a paid period.

## Rescheduling a consultation
You may reschedule the AI Audit Session or any paid consultation **once**, by informing us at least 24 hours before the scheduled time at {{email}} or {{phone}}. Sessions missed without notice, or a second reschedule request, are treated as delivered.

## Ending a monthly retainer or programme
Retainers and programmes run for the paid period. To stop renewing, give written notice at least 15 days before the next billing date. The current paid period is delivered in full and is not refundable. Fixed-term programmes (for example, a 6-month personal branding programme) continue for the agreed term.`;

const legal = [
  {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    intro: 'How Geniemagnet collects, uses and protects your information.',
    body: `*Last updated: ${updated}*

This website, geniemagnet.com, is owned and operated by **${biz}** ("Geniemagnet", "we", "us"). This policy explains how we handle personal information when you visit the website, contact us, book a consultation or use our services.

## Information we collect
- **Information you give us:** name, email, phone/WhatsApp number, company details, and anything you write in forms, applications or messages.
- **Payment information:** payments are processed by secure third-party payment gateways such as Razorpay, Stripe or PayPal. We receive confirmation of payment and limited details (name, email, phone, amount, transaction ID). **We never see or store your full card number, CVV, UPI PIN or net-banking credentials.**
- **Usage data:** pages visited, device and browser type, approximate location and referral source, collected through cookies and analytics tools such as Google Analytics and Meta Pixel.

## How we use it
- To respond to enquiries and deliver the services you purchase
- To schedule consultations and send related reminders by email, SMS or WhatsApp
- To issue invoices and meet tax and legal obligations
- To improve our website and measure advertising performance
- To send updates you have opted into (you can unsubscribe at any time)

## Sharing
We do not sell or rent your personal information. We share it only with service providers who help us operate — payment gateways, hosting, CRM, email/WhatsApp providers, analytics and advertising platforms — and only as needed for those purposes, or when required by law.

## Cookies
We use essential cookies to run the site and analytics/advertising cookies to understand traffic and measure campaigns. You can disable cookies in your browser; some features may not work as intended.

## Data retention and security
We keep information only as long as needed for the purposes above or as required by law, and protect it with reasonable technical and organisational safeguards.

## Your rights
You may request access to, correction of, or deletion of your personal data, and withdraw consent to marketing, by writing to {{email}}. Where applicable law (including India's Digital Personal Data Protection Act, 2023, the Information Technology Act, 2000 and its rules, or the GDPR) gives you additional rights, we will honour them.

## Grievance officer
In line with the Information Technology Act, 2000 and its rules, our grievance officer is **{{founder}}**, reachable at {{email}} or {{phone}}. We acknowledge complaints within 48 hours and aim to resolve them within 30 days.

## Children
Our services are intended for businesses and adults. We do not knowingly collect data from anyone under 18.

## Contact
${contactLine}`,
  },
  {
    slug: 'terms-and-conditions',
    title: 'Terms & Conditions',
    intro: 'The terms that apply when you use our website or purchase our services.',
    body: `*Last updated: ${updated}*

These terms govern your use of geniemagnet.com and any services purchased from **${biz}** ("Geniemagnet", "we", "us"). By using the website or making a payment, you agree to them.

## Our services
Geniemagnet provides professional services including AI consulting, business automation, CRM and WhatsApp automation, learning management systems, authority marketing and personal branding, video and creative production, Facebook and Instagram advertising management, and website development. The scope, deliverables, timelines and fees of each engagement are set out on our website, in a proposal, quotation or invoice ("Agreement").

## Prices and payments
- All prices on the website are in **Indian Rupees (INR)** unless stated otherwise. International clients may be billed in USD.
- Fees are payable in advance unless the Agreement says otherwise. Applicable taxes such as GST are added where required.
- Payments are processed securely by third-party payment gateways (such as Razorpay). By paying, you also agree to the gateway's terms.
- Advertising budgets paid to Meta, Google or other platforms are separate from our fees.
- Late or failed payments may pause work.

## Cancellation and refunds
Because our services are custom and work begins immediately, paid orders cannot be cancelled and fees are non-refundable, except for duplicate or failed payments and cases where we cannot deliver. Full details are in our [Cancellation & Refund Policy](/cancellation-and-refund-policy).

## Delivery
Services are delivered digitally or in person as described in our [Shipping & Delivery Policy](/shipping-and-delivery-policy). No physical goods are shipped.

## Client responsibilities
You agree to provide accurate information, timely access to accounts, approvals and materials, and to ensure that content you supply does not infringe anyone's rights. For production services, you agree to make yourself available for scheduled shoots. Delays on your side may extend timelines without reducing fees.

## Results
Marketing, advertising and AI outcomes depend on many factors outside our control, including market conditions, platform algorithms, your offer and your team's execution. **We do not guarantee specific revenue, leads, rankings, followers or other results.**

## Intellectual property
On full payment, you own the final deliverables created specifically for you. We retain ownership of our pre-existing tools, frameworks (including the A.T.T.R.A.C.T. Framework and MOMM), templates and know-how, and may display non-confidential work in our portfolio unless you ask us not to in writing. Software platforms are licensed under their own terms.

## Chargebacks
If you raise a chargeback or payment dispute for a service that has been delivered or started, we may share records of the engagement with the payment gateway and bank, and suspend ongoing work until the dispute is resolved.

## Limitation of liability
To the maximum extent permitted by law, our total liability for any claim relating to a service is limited to the fees you paid for that specific service in the three months before the claim. We are not liable for indirect or consequential losses.

## Governing law
These terms are governed by the laws of India. Courts in Erode, Tamil Nadu have exclusive jurisdiction.

## Contact
${contactLine}`,
  },
  {
    slug: 'cancellation-and-refund-policy',
    title: 'Cancellation & Refund Policy',
    intro: 'Paid orders cannot be cancelled and service fees are non-refundable. Duplicate or failed payments are always returned.',
    body: `*Last updated: ${updated}*

This policy applies to all payments made to **${biz}** through geniemagnet.com, payment links or invoices.

${cancelCore}

${refundCore}

## How to reach us
${contactLine}`,
  },
  {
    slug: 'refund-policy',
    title: 'Refund Policy',
    intro: 'Service fees are non-refundable. Duplicate or failed payments are always returned.',
    body: `*Last updated: ${updated}*

This policy applies to all payments made to **${biz}**. See also our [Cancellation & Refund Policy](/cancellation-and-refund-policy).

${refundCore}

## Contact
${contactLine}`,
  },
  {
    slug: 'cancellation-policy',
    title: 'Cancellation Policy',
    intro: 'Paid orders cannot be cancelled. Consultations may be rescheduled once.',
    body: `*Last updated: ${updated}*

This policy applies to all services purchased from **${biz}**. See also our [Cancellation & Refund Policy](/cancellation-and-refund-policy).

${cancelCore}

## Contact
${contactLine}`,
  },
  {
    slug: 'shipping-and-delivery-policy',
    title: 'Shipping & Delivery Policy',
    intro: 'All our services are delivered digitally or in person. Nothing is physically shipped.',
    body: `*Last updated: ${updated}*

**${biz}** sells professional services, not physical goods. **No products are shipped**, and no shipping charges apply.

## How and when services are delivered
- **AI Audit Session and consultations:** delivered online by video call (or in person at our Erode office by arrangement). The booking link and intake form are sent to your email or WhatsApp **within 1 working day** of payment, and the session is scheduled within **7 working days** at a mutually convenient time.
- **Reports, roadmaps and documents:** delivered by email or shared drive within the timeline stated in your proposal (typically 7–14 working days).
- **Software (LMS, CRM, WhatsApp automation, websites):** delivered as access to the configured platform with login credentials and handover training, within the timeline in your proposal.
- **Video and creative production:** shoots take place on agreed dates; edited files are delivered digitally, typically within 7 working days of each shoot.
- **Advertising management:** delivered through your own ad accounts, with regular reports.

## Delays
Timelines depend on you providing information, access and approvals on time. If we expect a delay on our side, we will inform you in advance.

## Contact
If you have not received a booking link or deliverable on time, contact us: ${contactLine}`,
  },
  {
    slug: 'disclaimer',
    title: 'Disclaimer',
    intro: 'Information on this website is general and does not guarantee results.',
    body: `*Last updated: ${updated}*

The content on geniemagnet.com — including articles, videos, examples and case studies — is for general information. It is not legal, financial or tax advice.

Results described on this website reflect specific clients and circumstances. **They are not typical and are not a promise of what you will achieve.** Business outcomes depend on your market, offer, budget, team and execution, as well as on third-party platforms outside our control.

Names of third-party platforms and tools (such as Meta, Facebook, Instagram, WhatsApp, Google and Razorpay) are trademarks of their owners. Geniemagnet is not affiliated with or endorsed by them. Tools we recommend are suggestions; please evaluate them for your own needs.

This website is operated by ${biz}.`,
  },
];

const regions = [
  {
    slug: 'ai-consulting-usa',
    title: 'AI Consulting for Coaches and Founder-Led Businesses in the USA',
    keyword: 'AI consultant for small business USA',
    intro: 'Senior AI consulting and automation for American coaches, consultants and service businesses — delivered remotely, with overlapping working hours.',
    angle: `## Why US founders work with us
US coaching and consulting businesses typically run on a stack of tools — a CRM, a course platform, a scheduler, a dozen automations — that nobody fully owns. We audit that stack, remove what is not earning its keep, and connect the rest with AI so leads are answered, nurtured and booked without the founder.

## Working across time zones
Our team works early and late India time so that live sessions fall in your morning (Eastern) or early morning (Pacific). Build work happens while you sleep, so progress is waiting for you each day.

## Typical first projects
- AI assistant that answers website and Instagram DMs and books calls
- Pipeline clean-up and automated follow-up in your existing CRM
- Content engine that turns one long video into a week of posts
- Owner dashboard with weekly numbers in one place`,
  },
  {
    slug: 'ai-consulting-uk',
    title: 'AI Consulting & Automation for UK Coaches, Consultants and SMEs',
    keyword: 'AI consultancy UK small business',
    intro: 'Practical AI implementation for UK service businesses that want to grow without hiring a larger team.',
    angle: `## Built for lean UK teams
Many UK consultancies and coaching practices are run by the founder with a small support team. Our audits find the repeat work — enquiries, onboarding, scheduling, reporting — that AI and automation can take over, and we implement it end to end.

## Convenient hours
India is 4.5 to 5.5 hours ahead of the UK, so our afternoon is your morning. Weekly reviews fit neatly into the UK working day.

## Data handled carefully
We work within your existing tools wherever possible and follow GDPR-aware practices: minimal data, clear access controls and documented processes your team can maintain.

## Typical first projects
- Automated enquiry handling and diary booking
- Client onboarding flows with documents and reminders
- AI knowledge assistant for your team's internal questions`,
  },
  {
    slug: 'ai-consulting-dubai-uae',
    title: 'AI Consulting and Marketing Automation in Dubai & the UAE',
    keyword: 'AI consulting Dubai',
    intro: 'AI systems, WhatsApp automation and creative-led Meta advertising for founders and consultants across the UAE.',
    angle: `## WhatsApp-first businesses
In the UAE, business happens on WhatsApp. We build WhatsApp Business API automations with AI assistants that reply in seconds, qualify enquiries in English and other languages, and push every lead into a CRM the owner can see.

## Close time zones, quick travel
The UAE is just 1.5 hours behind India, so we work your hours almost exactly — and our team can travel for in-person audits and shoots when needed.

## Authority for premium brands
For consultants, coaches and founders in Dubai's competitive market, we combine AI systems with personal branding and video production so the brand looks as premium as it is.`,
  },
  {
    slug: 'ai-consulting-australia',
    title: 'AI Consulting & Automation for Australian Coaches and Service Businesses',
    keyword: 'AI consultant Australia small business',
    intro: 'Remote AI consulting for Australian founders who want systems that keep selling and serving while they are offline.',
    angle: `## What we fix first
Australian coaching and consulting businesses often lose leads outside office hours and spend founder time on admin. We install AI-driven lead response, scheduling and follow-up so enquiries are handled instantly and the founder focuses on delivery.

## Working hours that fit
India is 4.5 to 5.5 hours behind eastern Australia. Our mornings overlap your afternoons for live calls, and build work continues into your evening.

## Typical first projects
- AI assistant for website chat and Instagram DMs
- CRM and automated nurture sequences
- Course or membership platform with automated reminders`,
  },
  {
    slug: 'digital-marketing-agency-erode',
    title: 'Digital Marketing Agency in Erode for Brands That Want to Grow',
    keyword: 'digital marketing agency in Erode',
    intro: 'Geniemagnet has helped Erode and Tamil Nadu businesses grow online since 2018 — with in-house video production, Meta ads, websites and automation.',
    angle: `## Local team, in-house crew
Our office is in Ramakrishna Nagar, Aapakudal, Erode. Our creative team shoots on location at your shop, factory, clinic or showroom, so your ads show your real business — not stock photos.

## What Erode businesses hire us for
- **Facebook & Instagram ads** powered by original reels and product videos
- **Websites** for textile, retail, manufacturing and service businesses
- **WhatsApp automation and CRM** so no enquiry is missed
- **Personal branding** for doctors, coaches, consultants and business owners

## Beyond Erode
We also serve clients in Coimbatore, Tiruppur, Salem, Chennai, Bengaluru and abroad. Meetings can be in Tamil or English.`,
  },
  {
    slug: 'ai-automation-for-coaches',
    title: 'AI Automation for Coaches and Consultants',
    keyword: 'AI automation for coaches',
    intro: 'The systems that let a coaching business sell, onboard and deliver without the coach doing every step by hand.',
    angle: `## The coach's bottleneck
Most coaching businesses hit a ceiling when the coach is also the salesperson, the support desk and the admin team. AI and automation remove that ceiling.

## What we automate
- **Lead response:** an AI assistant answers DMs and WhatsApp messages, shares the right content and books discovery calls.
- **Sales follow-up:** prospects who do not book get a sequence of value messages and reminders.
- **Onboarding:** payment triggers welcome messages, course access, contracts and scheduling automatically.
- **Delivery:** your own LMS with drip content, reminders and progress tracking.
- **Content:** one recorded session becomes reels, carousels, emails and posts.

## Start with an audit
We begin with the paid AI Audit Session to find which of these will pay back first in your business.`,
  },
];

export const pages = [
  ...legal.map((p) => ({ ...p, kind: 'legal', ctaText: '', ctaHref: '', keyword: '', seoTitle: `${p.title} | Geniemagnet`, seoDescription: p.intro, rev: 2 })),
  ...landingPages.map((p) => ({ kind: 'landing', ...p, seoTitle: `${p.title.replace(/\*/g, '')} | Geniemagnet`.slice(0, 70), seoDescription: p.intro.slice(0, 158), rev: 2 })),
  ...regions.map((r) => ({
    slug: r.slug,
    title: r.title,
    kind: 'landing',
    intro: r.intro,
    body: r.angle + `\n\n## How engagements start\nEvery engagement begins with the paid **AI Audit Session** — 90 minutes with a senior consultant, a review of your business beforehand and a written action plan afterwards. The fee is credited to your first engagement if you continue with us.`,
    ctaText: 'Apply for the AI Audit Session',
    ctaHref: '/consultation',
    keyword: r.keyword,
    seoTitle: `${r.title.replace(/ for Coaches.*| and Marketing.*/, '')} | Geniemagnet`.slice(0, 70),
    seoDescription: r.intro.slice(0, 158),
  })),
];
