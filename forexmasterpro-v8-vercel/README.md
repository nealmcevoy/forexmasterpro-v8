# ForexMasterProFX V8 — Vercel-ready standalone site

Standalone Next.js (App Router, TypeScript) build of ForexMasterProFX V8,
mirroring the Muse V8 artifact (Phase One). Ready to push to GitHub and
deploy on Vercel Pro ($20/month). The Muse V7/V8 artifacts and the live
V6 site at forexmasterprofx.com are untouched by this code.

## What is in here

- Home — “One Strategy. One Trade a Day. No Signals. No Hype.” /
  “Don't Trade Alone. Trade With a Purpose.”
- Academy — 20 lessons in 4 stages, with progress saved on-device
- Strategy — Sydney breakout: EUR/USD, confirmed 5-min close, swing stop, 1:2, one trade a day
- Results — corrected backtesting: February 5W/14L −4R, totals
  **99W / 128L / 227 trades, +70R, 43.61%, profit factor 1.55, expectancy +0.31R**,
  December incomplete to 23rd, provisional / awaiting owner verification.
  The old totals (94/124/218 and 96/128/224) are not used anywhere.
- Journal — email + password auth via Supabase, entry / stop / take profit,
  result in R, plan adherence, emotion, notes, chart screenshot upload to
  the Supabase `chart-screenshots` bucket, one plain “Download my trades”
  button. No JSON/CSV jargon.
- Premium Members' Hub and Performance Centre — equity curve, Trading
  Discipline Score (explained, based on rule-following not profit),
  compliant vs non-compliant comparison, breakdowns, calendar data.
  All figures are calculated from the signed-in user's own journal data;
  empty states are shown when there is no data — nothing is invented.
- Daily trade reviews — public preview, full breakdown Premium-only.
  Example review included is the real Tue 1 Dec 2026 EUR/USD long win
  (+2R: entry 1.08984, stop 1.08900, TP 1.09152, 07:30 → 08:30).
- Replay Academy, 30-Day Programme, simulated Prop Firm Challenge Centre,
  Premium masterclass library — infrastructure and honest labelling;
  licensed historical data is not yet connected (see below).
- Pricing — First 100 founding **£9.99/month**, next 200 **£14.99**,
  next 200 **£19.99**, established **£29.99**. Future elite
  £49.99–£79.99 is **not** advertised as an existing product.
  Founding members keep their price while continuously subscribed.
  Stripe Payment Link: https://buy.stripe.com/3cI00j2BqenB3Fk8v9ffy00
  (product prod_Vixwq1N4JfZmMl, price price_1UhW0GFuPcm1238FmM5pkCLY).
  Owner is NOT VAT registered.
- Discord Premium-only — no public invite links anywhere in the code.
- Partners — Blue Guardian, TradingView (evergreen aff_id=138217),
  The 5%ers, FTMO (live links); IC Markets and Vantage link-less.
- Mobile-first, iPhone-friendly, navy/gold branding. Risk warnings and
  affiliate disclosure throughout. No invented trades, testimonials or
  member numbers. No signals.

## 1. Push to GitHub

```bash
cd forexmasterpro-v8-vercel
git init
git add .
git commit -m "ForexMasterProFX V8 — Vercel-ready standalone build"
git branch -M main
git remote add origin https://github.com/<your-username>/forexmasterprofx-v8.git
git push -u origin main
```

Create the empty repo first at github.com/new (name it
`forexmasterprofx-v8`, private is fine). Do **not** commit `.env.local`
or any real key — `.gitignore` already excludes `.env*`.

## 2. Deploy on Vercel

1. Go to vercel.com → Add New → Project → Import the GitHub repo.
2. Framework preset: **Next.js** (auto-detected). Leave build/install
   commands as defaults (`npm install`, `npm run build`).
3. Plan: **Pro — $20/month** (Hobby is personal/non-commercial only;
   ForexMasterProFX takes payments and affiliate income, so it needs Pro).
4. Set the environment variables below, then Deploy.

## 3. Environment variables (Vercel → Project Settings → Environment Variables)

Set for **Production** (and Preview if you want previews to work):

| Variable | Value |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://rhzxpodcggmlozpdlkne.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase **Publishable** key (copy it in Supabase → Settings → API Keys; starts `sb_publishable_…`). **Never** the secret / service_role key. |
| `STRIPE_WEBHOOK_SECRET` | Only when the webhook is built (see below). Never commit it. |

There are no keys hard-coded anywhere in this repo — grep for
`sb_publishable` / `sb_secret` to confirm.

## 4. Point the domain at Vercel (only when ready to go live)

1. In Vercel → Project → Settings → Domains, add `forexmasterprofx.com`
   (and `www.forexmasterprofx.com` if wanted).
2. Vercel will show the DNS records to add at Namecheap.
   The domain is on Namecheap Web Hosting DNS, so records go in
   **cPanel Zone Editor**, not Namecheap Advanced DNS.
3. Do **not** change MX / SPF / DMARC records — mail stays on
   Private Email (MX mx1/mx2.privateemail.com, SPF
   `v=spf1 include:spf.privateemail.com ~all`).
4. Keep the current live V6 site backed up (server files `index-old.html`,
   `v1.html`, etc.) until the Vercel site is verified live.

## What still needs owner setup

- **Supabase publishable key** — paste it into Vercel env vars (above).
  The Supabase project, tables and `chart-screenshots` bucket already
  exist. If the `trades` / `memberships` / `reviews` tables are not yet
  in that project, run `supabase/migrations.sql` once in Supabase
  SQL Editor. In Supabase Auth → URL Configuration, set Site URL to
  `https://forexmasterprofx.com` and add redirect
  `https://forexmasterprofx.com/**`.
- **Stripe webhook** — not live. `app/api/stripe-webhook/route.ts`
  currently returns 501. Until it is implemented (signature verification
  + write to Supabase `memberships`), Premium is activated **manually**:
  owner checks Stripe, then grants Premium / the Discord Premium Member
  role by hand. Do not claim automation is live.
- **Discord role automation** — manual for now, same as above.
- **Licensed historical EUR/USD 5-min data** for Replay Academy — the
  8 synthetic demo exercises in the Muse V8 are not copied here; this
  build labels replay as awaiting licensed data. Import genuine data
  before presenting replay as historical.
- **GA4 / Search Console** — not wired in yet; add the Measurement ID
  when the owner supplies it.
- **Mailchimp DNS** — DMARC is live; the 2 DKIM CNAMEs
  (`k2._domainkey` → `dkim2.mcsv.net`, `k3._domainkey` → `dkim3.mcsv.net`)
  were still missing at last check because the Namecheap login was
  rejected — resolve the correct Namecheap login before retrying.
- **Legal / regulatory review** before public launch, as flagged in V8.

## Local development

```bash
npm install
cp .env.example .env.local   # then fill in the real publishable key
npm run dev                  # http://localhost:3000
npm run build                # production build check
```
