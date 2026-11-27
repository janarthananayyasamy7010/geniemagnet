# Geniemagnet — website + marketing dashboard

The geniemagnet.com website (3D hero, services, paid AI Audit Session, blog, international landing pages, legal policies) and a private dashboard at **/admin** where you edit everything without touching code.

Built with Next.js 15, React Three Fiber, Tailwind CSS 4 and Supabase.

---

## 1. Go live (about 30 minutes, one time)

### a) Create the database (Supabase, free)
1. Sign up at **supabase.com** → **New project** (choose the Mumbai region).
2. Open **SQL Editor** → paste everything from [`supabase/schema.sql`](supabase/schema.sql) → **Run**.
3. Go to **Project Settings → API** and copy:
   - **Project URL** → `SUPABASE_URL`
   - **service_role key** (secret) → `SUPABASE_SERVICE_ROLE_KEY`

All starter content (services, 6 blog posts, 30 days of social posts, policies, FAQs, international pages) loads into the database automatically on first visit.

### b) Deploy (Vercel, free)
1. Sign in to **vercel.com** with GitHub → **Add New → Project** → import `geniemagnet`.
2. Under **Environment Variables**, add the values from [`.env.example`](.env.example). The minimum:

   | Name | Value |
   |---|---|
   | `NEXT_PUBLIC_SITE_URL` | `https://geniemagnet.com` |
   | `ADMIN_PASSWORD` | a long password only you know |
   | `SESSION_SECRET` | any random 40-character string |
   | `SUPABASE_URL` | from step a |
   | `SUPABASE_SERVICE_ROLE_KEY` | from step a |
   | `CRON_SECRET` | another random string |

3. Click **Deploy**.

### c) Point your domain
Vercel → Project → **Settings → Domains** → add `geniemagnet.com` and `www.geniemagnet.com`, then add the DNS records Vercel shows at your domain registrar.

### d) Sign in
Open **https://geniemagnet.com/admin** and sign in with `ADMIN_PASSWORD`.

---

## 2. Before you announce the site — fill these in the dashboard

**Dashboard → Brand, contact & payments**
- Already filled in: office phone +91 98942 63690 (also used for the WhatsApp button), support@geniemagnet.com, Instagram @genie.magnet
- Instagram, Facebook, LinkedIn, YouTube, Justdial links
- **AI Audit Session fee** — ₹15,000 for India. The international price ($299) is a placeholder; change it if needed.
- **Razorpay payment link** (Razorpay → Payment Links / Payment Pages) and **Stripe or PayPal link** for international clients
- Booking calendar link (Calendly / Cal.com)
- Google Analytics 4 ID, Meta Pixel ID, Search Console verification code
- Founder photo

**Instagram reels** load automatically from **@genie.magnet** on the homepage and Work page as soon as Meta is connected (section 4) — newest first, refreshed every hour, playing right on the site. Until then visitors see a link to your profile. To pin specific reels, add their links in Dashboard → Instagram reels.

**Dashboard → Case studies / Testimonials** — add real client results (with permission). These sections stay hidden until you add something.

---

## 3. What the dashboard does

| Section | What you can do |
|---|---|
| **Homepage** | Edit every headline, paragraph and button. Reorder or hide sections. |
| **Services** | Add/edit services, pricing notes, features and the full service page. |
| **Pages & policies** | Privacy, Terms, Refund, Cancellation, Delivery, Disclaimer, plus SEO landing pages (USA, UK, UAE, Australia, Erode, coaches). Add new landing pages any time. |
| **Blog & SEO** | Write or paste an article. A live **SEO score** checks 18 ranking factors as you type (keyword placement, title and meta length, word count, headings, links, images, readability) and shows a Google preview. **Fix & optimise with AI** corrects grammar and rewrites title, meta description and structure for ranking. **Write with AI** drafts a full article from your instructions. Publish now, save as draft, or schedule a date. |
| **Social calendar** | Month and list views. 30 days of posts are already planned. **Bulk add** many posts at once, **Generate with AI** creates a batch of drafts from a brief, **Copy caption**, **Mark as posted**, and **Publish now / Publish automatically** for Instagram and Facebook once Meta is connected. |
| **Leads** | Every contact form and consultation application, with stages (New → Paid session → Won), notes, WhatsApp link and CSV export. |
| **Brand, contact & payments** | Colours (the whole site re-themes), contact, social links, fee, payment links, tracking codes. |

Changes appear on the live site within about a minute.

---

## 4. Optional power-ups

### AI writing assistant
Get an API key at **console.anthropic.com** → add `ANTHROPIC_API_KEY` in Vercel → redeploy. This turns on *Write with AI*, *Fix & optimise with AI* and *Generate with AI*.

### Connect Instagram & Facebook (auto-publishing)
1. Your Instagram must be a **Business** or **Creator** account linked to a Facebook Page.
2. At **developers.facebook.com** create an app (type *Business*), add **Instagram Graph API** and **Facebook Login**.
3. In the **Graph API Explorer**, generate a token with `instagram_basic`, `instagram_content_publish`, `pages_show_list`, `pages_read_engagement`, `pages_manage_posts`, then exchange it for a **long-lived Page access token**.
4. Find your Page ID and Instagram Business Account ID (`GET /me/accounts`, then `GET /{page-id}?fields=instagram_business_account`).
5. Add `META_ACCESS_TOKEN`, `META_FB_PAGE_ID`, `META_IG_USER_ID` in Vercel → redeploy.

The same connection powers the automatic reels feed on the website.

Instagram needs a public image or video URL — upload media in the post editor and it is hosted for you. LinkedIn and YouTube stay manual (copy the caption).

### Run the scheduler more often
Vercel's free plan runs `/api/cron/publish` once a day (9:00 am IST). For posts at exact times, create a free job at **cron-job.org** that calls
`https://geniemagnet.com/api/cron/publish?key=YOUR_CRON_SECRET` every 15 minutes.

Scheduled **blog posts** go live at their time automatically, without the cron.

---

## 5. SEO checklist after launch
1. **Google Search Console** → add property `geniemagnet.com` → paste the verification code in Dashboard → Settings → submit `https://geniemagnet.com/sitemap.xml`.
2. **Bing Webmaster Tools** → import from Search Console.
3. Update your **Google Business Profile** website link to geniemagnet.com.
4. Publish **one blog post a week**, aiming for an SEO score above 80. Target one keyword per post.
5. Link every new post to at least two service pages.

Built in: automatic sitemap, robots.txt, RSS feed, canonical URLs, Open Graph images, and structured data (Organization, LocalBusiness, Service, BlogPosting, FAQ, Breadcrumb).

---

## 6. Payment gateway approval
Razorpay, Stripe and PayPal reviewers look for these pages — all are live and linked in the footer:
About, Contact (with full address), Pricing, Terms & Conditions, Privacy Policy, Refund Policy (no refunds; duplicate/failed charges corrected), Cancellation Policy (no cancellations; one reschedule), Shipping & Delivery Policy (digital services).

The policies follow your no-refund, no-cancellation rule. Have a lawyer review them before relying on them.

---

## 7. For developers

```bash
npm install
npm run dev          # http://localhost:3000, dashboard password: geniemagnet
```

Without Supabase variables, content is stored in `.data/db.json` (local testing only).

```
app/(site)/        public website
app/admin/         dashboard
app/api/           leads, admin CRUD, uploads, AI, Meta publishing, cron
components/        site + admin UI (MagnetField.tsx is the 3D genie hero; genieShape.ts is the traced logo)
content/           starter content that seeds the database
lib/store.ts       storage (Supabase or local JSON)
lib/seo.ts         SEO analyser used by the blog editor
lib/schemas.ts     dashboard form definitions — add a field here and it appears in the dashboard
```
