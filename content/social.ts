type P = [string, string, string, string, string]; // pillar, format, platforms, hook/title, caption

const tags = {
  ai: '#AIConsulting #BusinessAutomation #AIForBusiness #Geniemagnet',
  brand: '#PersonalBranding #AuthorityMarketing #CoachesOfInstagram #Geniemagnet',
  ads: '#FacebookAds #MetaAds #ContentCreation #Geniemagnet',
  msme: '#MSME #SmallBusinessIndia #ErodeBusiness #Geniemagnet',
  sys: '#OwnerFreedom #BusinessSystems #CRM #Geniemagnet',
};

const plan: P[] = [
  ['ai', 'Reel', 'Instagram,Facebook', 'Your business is capped at your calendar', 'If every lead, approval and follow-up passes through you, your business can only grow as fast as your diary.\n\nWe audit where your time goes and hand the repeat work to AI and automation.\n\nComment AUDIT to get our checklist.'],
  ['brand', 'Carousel', 'Instagram,LinkedIn', '3 questions every coach must answer before posting', '1. Who exactly do you serve?\n2. What problem do you solve better than anyone?\n3. What do you believe that others in your field do not?\n\nAnswer these and your content writes itself. Save this for your next planning day.'],
  ['ads', 'Reel', 'Instagram,Facebook', 'Why your Facebook ads stopped working in week 6', 'It is rarely the audience. It is the creative.\n\nWe run a loop: Shoot → Post → Launch → Learn → Reshoot. Fresh creative every week keeps costs falling instead of climbing.'],
  ['sys', 'Single image', 'LinkedIn,Facebook', 'Owner vs operator', 'An operator runs the steps. An owner owns the system that runs the steps.\n\nWhich one did you spend this week being?'],
  ['msme', 'Reel', 'Instagram,Facebook', 'Behind the scenes: a shoot day in Erode', 'Lights, products, the founder on camera and a team that knows what makes people stop scrolling.\n\nThis is how every Geniemagnet ad begins — with real content, not stock photos.'],
  ['ai', 'Carousel', 'Instagram,LinkedIn', '4 AI projects that pay back first', '1. Instant lead replies on WhatsApp\n2. Follow-up that never forgets\n3. One video → a week of content\n4. An internal assistant so staff stop asking the owner\n\nWhich one would save you the most hours?'],
  ['brand', 'Reel', 'Instagram,YouTube', 'Followers are not the metric', 'Track enquiries, booked calls, conversion and average fee.\n\nA coach with 3,000 of the right followers can out-earn one with 300,000 of the wrong ones.'],
  ['ai', 'Reel', 'Instagram,Facebook', 'A lead that waits 1 hour is a lead you probably lost', 'Speed to lead beats a perfect pitch.\n\nOur AI assistants reply on WhatsApp in seconds, qualify the enquiry and book the call — at 2 pm or 2 am.'],
  ['sys', 'Carousel', 'LinkedIn,Instagram', 'The 5-part owner-independent stack', 'CRM → WhatsApp automation → AI assistant → client/learning portal → owner dashboard.\n\nGet these five working together and your business stops needing you for every step.'],
  ['ads', 'Reel', 'Instagram,Facebook', 'The first 2 seconds decide your ad', 'Lead with the problem, a bold claim or movement. Not your logo.\n\nWe test hooks separately every week so we know exactly what made people stop.'],
  ['brand', 'Single image', 'LinkedIn', 'Founder note: family, freedom, service', 'Three values guide every decision at Geniemagnet: family, freedom and service.\n\nWe build businesses that give their owners the same. — Janarthanan A.'],
  ['msme', 'Carousel', 'Instagram,Facebook', 'Does a small shop really need a website?', 'Yes — if you want to be found on Google, look credible on the first visit and receive enquiries on WhatsApp while you sleep.\n\nOur MSME website packages exist for exactly this.'],
  ['ai', 'Reel', 'Instagram,LinkedIn', 'Why we charge for our first consultation', 'Because it is real work. We study your business before the call and you leave with a written action plan.\n\nFree calls get forgotten. Paid strategy gets used.'],
  ['ads', 'Carousel', 'Instagram,Facebook', 'Native beats polished', 'Ads that look like content outperform ads that look like ads.\n\nFaces > graphics. Real customers > models. Captions on, always.'],
  ['sys', 'Reel', 'Instagram,Facebook', 'Do not automate a broken process', 'If the manual process does not work, automation only helps it fail faster.\n\nDocument → fix → then automate.'],
  ['brand', 'Reel', 'Instagram,YouTube', 'One shoot day, thirty pieces of content', 'Our coaches film once a month. We turn that day into reels, carousels, LinkedIn posts and emails for the next four weeks.\n\nConsistency without burnout.'],
  ['ai', 'Carousel', 'LinkedIn,Instagram', 'What to skip in your first year of AI', '✗ Custom AI models\n✗ Ten tools at once\n✗ Automating chaos\n\n✓ One high-value workflow, fully adopted, then the next.'],
  ['msme', 'Reel', 'Instagram,Facebook', 'WhatsApp app vs WhatsApp Business API', 'The app is great for one phone. The API is built for teams, CRM, automation and AI.\n\nGrowing past 50 enquiries a day? It is time to move.'],
  ['ads', 'Reel', 'Instagram,Facebook', 'Shoot → Post → Launch → Learn → Reshoot', 'Our entire ad track record comes from this loop. Every week the data tells us what to film next.\n\nThat is why our clients’ reach compounds instead of fading.'],
  ['sys', 'Single image', 'LinkedIn,Facebook', 'If you disappeared for 30 days…', '…would your business still sell, serve and send invoices?\n\nIf not, you do not have a business problem. You have a systems problem.'],
  ['brand', 'Carousel', 'Instagram,LinkedIn', 'Own your LMS, own your audience', 'Course marketplaces take commission, hide your brand and own your student data.\n\nA branded LMS puts all three back in your hands.'],
  ['ai', 'Reel', 'Instagram,Facebook', 'Inside an AI audit', 'Sales. Delivery. Team. Numbers.\n\nWe study all four, put a value on every gap, and give you a ranked, priced roadmap. You start at the top.'],
  ['msme', 'Single image', 'Facebook,Instagram', 'Why we serve MSMEs', 'Every large company was once a small one.\n\nOur essentials packages — websites, WhatsApp automation, CRM — are how we keep our mission to empower MSMEs.'],
  ['ads', 'Carousel', 'Instagram,Facebook', '5 hooks that worked for our clients this year', '1. Call out the exact customer\n2. Show the result first\n3. Say the unpopular opinion\n4. Ask the painful question\n5. Show the founder at work\n\nSave and test one this week.'],
  ['brand', 'Reel', 'Instagram,LinkedIn', 'Authority shortens your sales calls', 'When a prospect has watched you explain their problem twenty times, the sales call becomes a formality.\n\nThat is the real ROI of personal branding.'],
  ['ai', 'Carousel', 'LinkedIn,Instagram', 'AI for coaches: what to automate', 'Lead response · Sales follow-up · Onboarding · Course delivery · Content repurposing.\n\nThe coach coaches. The system does the rest.'],
  ['sys', 'Reel', 'Instagram,Facebook', 'From operator to CEO', 'The founder’s job is direction, relationships and the few decisions that matter.\n\nEverything else deserves a system.'],
  ['ads', 'Reel', 'Instagram,Facebook', 'Ads without a follow-up system waste money', 'We route every Meta lead straight into CRM and an AI WhatsApp reply. Contacted in seconds, not hours.'],
  ['msme', 'Reel', 'Instagram,Facebook', 'Client spotlight (add a real client story)', 'Replace this with a real client result and their permission.\n\nWhat changed, how fast, and what they said about it.'],
  ['ai', 'Single image', 'Instagram,LinkedIn,Facebook', 'AI Audit Session — applications open', 'A 90-minute working session with a senior consultant and a written action plan for your business.\n\nIndia and international clients. Apply via the link in bio.'],
];

export function socialSeed(start = '2026-11-30') {
  const base = new Date(start + 'T13:30:00.000Z'); // 7:00 pm IST
  return plan.map(([pillar, format, platforms, title, caption], i) => {
    const d = new Date(base.getTime() + i * 86400000);
    return {
      slug: `day-${String(i + 1).padStart(2, '0')}-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40).replace(/-$/, '')}`,
      status: 'scheduled' as const,
      scheduled_at: d.toISOString(),
      data: {
        title,
        pillar,
        format,
        platforms: platforms.split(','),
        caption,
        hashtags: (tags as Record<string, string>)[pillar],
        mediaUrl: '',
        notes: format === 'Reel' ? 'Shoot vertical 9:16, 20–40 s, captions burned in.' : '',
        log: [] as string[],
      },
    };
  });
}
