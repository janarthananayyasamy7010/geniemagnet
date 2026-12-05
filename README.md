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
- Already filled in: office phone +91 98942 63690 (also used for the WhatsApp button), support@geniemagnet.com, Instagram @genie_magnet
- Instagram, Facebook, LinkedIn, YouTube, Justdial links
- **AI Audit Session fee** — ₹15,000 in India, $299 for international clients.
- **Razorpay payment link** (Razorpay → Payment Links / Payment Pages) and **Stripe or PayPal link** for international clients
- Booking calendar link (Calendly / Cal.com)
- Google Analytics 4 ID, Meta Pixel ID, Search Console verification code
- Founder photo

**Instagram reels** load automatically from **@genie_magnet** on the homepage and Work page as soon as you click **Connect Instagram** in the dashboard (section 4) — newest first, refreshed every hour, playing right on the site. Until then visitors see a button that opens your Instagram page. To pin specific reels, add their links in Dashboard → Instagram reels.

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

### Connect Instagram & Facebook (reels feed + auto-publishing)
Open **Dashboard → Connect Instagram**. It shows the steps:
1. Make @genie_magnet a **Professional (Business)** account linked to your Facebook Page.
2. Create a free app at **developers.facebook.com** (type *Business*), add **Facebook Login for Business** and **Instagram Graph API**, and add the redirect URL shown on the Connect page.
3. Put the **App ID** and **App secret** in Vercel as `META_APP_ID` and `META_APP_SECRET`, then redeploy.
4. Click **Connect with Facebook** and approve. Done — reels appear on the site within an hour and calendar posts can publish automatically.

You can also paste an access token on the same page instead. Instagram needs a public image or video for each post — upload media in the post editor and it is hosted for you. LinkedIn and YouTube stay manual (copy the caption).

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

## 6. Razorpay approval checklist
In Razorpay → Account & Settings → Website details, use these URLs:

| Razorpay asks for | URL |
|---|---|
| Terms & Conditions | https://geniemagnet.com/terms-and-conditions |
| Privacy Policy | https://geniemagnet.com/privacy-policy |
| Cancellation & Refund Policy | https://geniemagnet.com/cancellation-and-refund-policy |
| Shipping & Delivery Policy | https://geniemagnet.com/shipping-and-delivery-policy |
| Contact Us | https://geniemagnet.com/contact |
| Pricing | https://geniemagnet.com/pricing |
| About | https://geniemagnet.com/about |

Before the review:
1. Dashboard → Brand, contact & payments → **Legal business name** must match the name on your Razorpay/GST account exactly. It appears on every policy page.
2. Phone, email and address are filled in (they appear on Contact and every policy).
3. The website is live on https with no test or "coming soon" content.

The policies follow your rules (no refunds, no cancellations) and include what reviewers check for: INR pricing, refund timelines for failed or duplicate payments (5–7 working days), delivery timelines, a grievance officer, governing law and contact details. Have a lawyer review them before relying on them.

## 7. Search, Tamil SEO and lead qualification
- **No dead ends:** any unknown URL is sent to the closest real page (e.g. `/personal-branding` → personal branding) or to search results.
- **Site search** on the homepage and at `/search`.
- **Ranking pages** for personal branding (India, Tamil Nadu, Chennai, Coimbatore, Madurai, Tamil professionals worldwide, a Tamil-language page), authority marketing, and Facebook ads in Tamil Nadu, Chennai and Coimbatore. Edit them under Dashboard → Pages & policies.
- **Personal branding applications** at `/personal-branding-application` ask about experience, shoot availability, camera comfort, 6-month commitment and investment range. Each lead gets a fit score (out of 9); 7+ is marked **Qualified** in Dashboard → Leads.
- **Starter content upgrades:** when new starter content ships, live sites receive it automatically — except anything you have edited in the dashboard.

## 8. Cleaning up after the old WordPress site
The site now protects your domain's reputation automatically:
- **Hacked and old WordPress URLs answer "410 Gone"** — `wp-admin`, `wp-login.php`, `.php` files, `/category/`, `/tag/`, `/author/`, date archives (`/2022/05/…`), `?p=`/`?s=` links, casino/pharma/loan/adult/crypto spam words, and Japanese/Chinese/Russian keyword-hack URLs. Google removes 410 URLs from its index fastest. (Tamil URLs are allowed.)
- **Real old pages** such as `/about-us/` or `/contact-us` redirect permanently (308) to the matching new page.
- **Anything else** shows a friendly "page removed" screen with search and links, and tells Google it is a 404.
- **Your own list:** Dashboard → Brand, contact & payments → *Old URLs & redirects*. Paste spam URLs from Search Console to remove them, or add `/old -> /new` redirects.

### One-time cleanup checklist
1. **Hostinger → File Manager:** delete any old WordPress folders (`public_html`, subdomain folders) and unused databases. Run Hostinger's malware scanner.
2. **Hostinger → Domains → DNS / Subdomains:** delete every subdomain you don't actively use. A forgotten subdomain is how sites get hijacked.
3. **Change every password** (Hostinger, FTP/SFTP, databases, email, old WordPress users) and turn on 2-factor login for Hostinger, Google, Meta and GitHub.
4. **Google Search Console** → add a *Domain* property (covers all subdomains) → check *Security issues* and *Manual actions*; if anything is listed, fix it and click *Request review*. Submit `https://geniemagnet.com/sitemap.xml`. Use *Removals* for urgent spam URLs.
5. **Bing Webmaster Tools:** import from Search Console and submit the sitemap.
6. **Email reputation (DNS):** SPF and DKIM are set for Hostinger Mail. Change DMARC from `p=none` to
   `v=DMARC1; p=quarantine; rua=mailto:support@geniemagnet.com; adkim=r; aspf=r` once you've confirmed every service that sends email as @geniemagnet.com is listed in SPF.

## 9. For developers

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
