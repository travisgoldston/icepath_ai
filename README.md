# Icepath.ai — Marketing Website & Product Prototype

The public marketing website for **Icepath** (https://icepath.ai) and the
interactive prototype of its first product, **Icepath Intelligence**.

This is a standalone app. It is intentionally separate from the Icepath
tool at https://icepath.app (a separate Next.js codebase), because the two
sites need different homepages and about pages, and because the marketing
site should stay separate from application functionality where practical.

**Status: local-only draft. Nothing here is deployed.** Deployment is a
manual step (Vercel project + DNS) owned by Travis.

## What this site is — and is not

- **It is** a premium marketing site: homepage, product page, pricing,
  resources, about, contact, privacy, terms — plus an interactive audit
  prototype and an interactive product dashboard preview.
- **It is not** the product. Every metric on this site is **sample data**
  for a fictional business (Acme Plumbing & Heating, Springfield), labeled
  with a "Sample data" badge everywhere it appears. The audit prototype
  fetches nothing and measures nothing.
- **The real measurement tool** is the deterministic analyzer at
  https://icepath.app/analyze. The pricing page and the audit prototype
  both link to it as the escape hatch for a real audit.
- **No backend exists.** No auth, no database, no payments, no email
  delivery. The contact form and the waitlist form show honest demo
  states. "Sign In" links to https://icepath.app, where the real Google
  sign-in lives.

## Stack

- Next.js 16 (App Router) + React 19 + TypeScript (strict)
- Tailwind CSS v4, CSS-first `@theme` design tokens in `app/globals.css`
- Geist + Geist_Mono via `next/font/google` (same as icepath.app)
- `lucide-react` — the only added dependency; no charting libraries
  (all charts are hand-rolled SVG, matching the icepath.app precedent)
- No other runtime dependencies. No API keys, no secrets, no backend
  calls.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

## Scripts

```bash
npm run dev        # local development server
npm run build      # production build (also runs type checking via Next)
npm run start      # serve the production build
npm run lint       # ESLint (Next core-web-vitals + TypeScript rules)
npm run typecheck  # tsc --noEmit
```

## Project structure

```
app/
  layout.tsx            Root layout: fonts, metadata, header/footer
  page.tsx              Homepage (7 sections per the design brief)
  icon.svg              The deployed iP+path favicon mark
  globals.css           Tailwind v4 tokens + base styles
  intelligence/         Product overview page
  pricing/              Two tiers; free tier links to the live analyzer
  resources/            Editorial resource center (guides, no case studies)
  about/                Company and mission
  audit/                Interactive audit prototype (sample data only)
  contact/              Contact form (honest demo state)
  privacy/              DRAFT placeholder — requires legal review
  terms/                DRAFT placeholder — requires legal review
components/
  SiteHeader.tsx        Sticky nav + mobile menu (client)
  SiteFooter.tsx        Footer with placeholder social note
  LogoMark.tsx          The existing iP+path mark, inline SVG
  ui.tsx                Container, Button, Eyebrow, SectionHeading,
                        SampleBadge, Card
  charts.tsx            Hand-rolled SVG: donut, trend line, bar lists,
                        history bars
  DashboardMock.tsx     Hero product dashboard mockup (sample data)
  DashboardPreview.tsx  Interactive tabbed product preview (client)
  AuditFlow.tsx         Multistep audit prototype (client)
  ContactForm.tsx       Contact form with validation + demo state (client)
  WaitlistForm.tsx      Pricing waitlist demo state (client)
lib/
  site.ts               URLs, tagline, nav/footer link lists
  sample-data.ts        All demonstration data (fictional business only)
```

## Design tokens

Brand colors live in `app/globals.css` under `@theme`:

| Token    | Value     | Use                        |
| -------- | --------- | -------------------------- |
| `navy`   | `#102B49` | Headings, primary buttons  |
| `deep`   | `#173D63` | Hover states, dark panels  |
| `water`  | `#0E3A5D` | Deep accents               |
| `glacier`| `#2E7FC2` | Links, accents, charts     |
| `bright` | `#398DD6` | Secondary chart color      |
| `brand`  | `#68B0E8` | Icepath Blue, light accents|
| `frost`  | `#EAF4FC` | Soft fills                 |
| `mist`   | `#D9EAF7` | Selection, chart fills     |
| `paper`  | `#F7FAFC` | Section backgrounds        |
| `line`   | `#E3EBF3` | Borders                    |
| `ink`    | `#101A24` | Body text                  |
| `charcoal`| `#182433`| Dark surfaces              |

Body copy uses Tailwind's slate scale (`slate-500` `#64748B`,
`slate-600`). No trademark symbols appear anywhere on this site.

## Deployment (manual — Travis's clicks)

1. Create a Vercel project from the repository containing this app
   (framework preset: Next.js; defaults are correct).
2. Add the `icepath.ai` domain (and `www`, if wanted) to the project.
3. At the registrar, point DNS at Vercel (A/ALIAS + CNAME per Vercel's
   instructions) and wait for propagation.
4. Verify: homepage, `/intelligence`, `/pricing`, `/resources`,
   `/about`, `/audit`, `/contact`, `/privacy`, `/terms` all return 200,
   and the favicon shows the iP mark.

Do **not** point `icepath.ai` at this app until the copy, pricing, and
legal placeholders have been reviewed — the pricing page's Growth tier
and the privacy/terms pages are explicitly marked not-ready.

## Future integrations (NOT implemented)

Each item below needs real backend work before it can be claimed on
this site. None of them are connected, stubbed, or faked here.

- **Google Search Console** — real search performance data. Needs OAuth
  per customer, token storage, and a data pipeline.
- **Google Business Profile** — listings and review data. Needs OAuth
  and the GBP API.
- **Website crawling / SEO analysis** — replacing the audit prototype's
  sample data with real measurements. The deterministic rulebook already
  exists in the icepath.app analyzer; the marketing site must call a
  real analysis service instead of rendering sample data.
- **Competitor monitoring** — scheduled public-signal collection and
  storage; needs a database and a job runner.
- **AI visibility testing** — prompt runs against AI providers. Needs
  provider API keys (server-side only), cost controls, and honest
  methodology copy. No provider is connected today.
- **Supabase auth + database** — accounts, saved audits, historical
  reporting. The icepath.app codebase already has a Supabase schema
  (Radar, 12 tables); the marketing site has no database at all.
- **Stripe subscriptions** — the $79/month Growth tier. Needs Stripe
  products/prices, checkout, webhooks, and customer portal. The
  waitlist form on `/pricing` collects nothing today.
- **Contact inbox** — the contact form needs a real delivery path
  (email service or CRM) before messages can be received.
- **Legal review** — `/privacy` and `/terms` are marked drafts on every
  section and must be reviewed by counsel before launch.
- **Analytics** — no tracking is installed. If analytics are wanted,
  add them deliberately (and disclose them in the privacy policy).
