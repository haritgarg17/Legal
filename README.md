# NormaGrid (Temporary Pre-Launch Concept) — LegalTech & Compliance SaaS Validation Platform

A full-stack **Next.js App Router + TypeScript + Tailwind CSS + Supabase** pre-launch website, market validation engine, interactive readiness diagnostic, waitlist system, and private Lead CRM built for an upcoming LegalTech & compliance SaaS tailored to Indian SMEs, startups, and growing businesses.

> **Pre-Launch Notice:** The product identity (`NormaGrid` by default) is an independent, centrally configurable temporary working concept. This platform is currently in **concept validation and market research** — it is not commercially operational, contains no fabricated customer metrics or unconfirmed launch dates, and does not constitute legal advice.

---

## Key Capabilities

1. **Centralised Configurable Brand Identity (`src/config/brand.ts`)**
   - Single config file + environment variable overrides (`NEXT_PUBLIC_BRAND_NAME`, `NEXT_PUBLIC_DATA_CONTROLLER_LABEL`, etc.).
   - No references to any existing company, founder, agency, or partner.

2. **Public Pre-Launch Experience (`/`)**
   - **Floating Glassmorphic Sticky Navbar** with scroll-compact behavior and smooth dark/light mode switching.
   - **Hero Section** with lightweight WebGL Aurora shader (`src/components/effects/aurora-webgl.tsx`), animated typography, magnetic CTAs, and an interactive **Illustrative Dashboard Concept**.
   - **Problem Awareness Section** featuring 10 interactive challenge cards with multi-select carry-over directly into the Market Validation Survey.
   - **Product Ecosystem Bento Grid** separating **Core Concept Modules** (POSH Compliance, Agreement Management, Legal Documentation, Compliance Management) from **Potential Future Enhancements** (Intelligent Legal Assistant, Professional Legal Support).
   - **Interactive Concept Simulation Workspace** (`Experience What We're Building`) with 7 clickable demonstration modules (Compliance Overview, Statutory Calendar, Contract Repository, Document Generation Preview, POSH Management, Notification Centre, Simulated Legal Assistance).
   - **Free Business Legal Readiness Assessment** (rule-based scoring engine `src/lib/assessment-scoring.ts` out of 100 across 4 operational pillars, functional without sign-up, optional email summary & research opt-in).
   - **5-Step Conversational Market Validation Survey** supporting anonymous submissions, conditional prompts, pricing willingness-to-pay research tiers, abandonment analytics, and confetti confirmation.
   - **Early Access Waiting List** (10 role categories, duplicate-safe upsert, optional transactional confirmation email).
   - **Community & Collaboration Hub** (6 enquiry categories including Pilot Testing & Professional Collaboration).
   - **Interactive 8-Stage Roadmap**, **Our Vision (4 Principles)**, **12-Item Pre-Launch FAQ**, and **Final Conversion Banner**.

3. **Privacy, Trust & Data Rights (`/privacy`, `/terms`, `/disclaimer`, `/contact`)**
   - Draft policy placeholders requiring legal review and entity configuration prior to public deployment.
   - Dedicated contact & data deletion request workflow connected to Supabase (`contact_enquiries` + `leads.deletion_requested_at`).

4. **Private Secure Admin Dashboard & CRM (`/admin`)**
   - Protected by Next.js 16 `src/proxy.ts`, Supabase Auth SSR cookies, and `public.admin_accounts` active RBAC verification (`super_admin`, `admin`, `researcher`).
   - **Live Database Overview** (`/admin`): real visitor, survey, early access, pilot, qualified lead, enquiry, assessment, and conversion metrics.
   - **Market Research Analytics** (`/admin/analytics`): interactive Recharts breakdowns of industry, size, location, top challenges, requested features, current legal spend, willingness to pay, pilot interest, UTM sources, and survey funnel drop-off.
   - **Lead Management CRM** (`/admin/leads` & `/admin/leads/[id]`): search, multi-filter, 8 lead statuses, follow-up notes & dates, tags, assignee tracking, consent logs, and formula-safe **CSV & Excel (`.xlsx`) exports**.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, `cacheComponents: true`, `src/proxy.ts`)
- **Language:** TypeScript (strict)
- **Styling & UI:** Tailwind CSS v4, Radix UI primitives, Motion (`motion/react`), Lucide Icons, Sonner
- **Forms & Validation:** React Hook Form, Zod
- **Database & Auth:** Supabase PostgreSQL, Supabase Auth (`@supabase/ssr`), strict Row-Level Security (RLS)
- **Analytics & Export:** Recharts, ExcelJS, cookie-free event ingestion (`/api/analytics/event`)
- **Email & Abuse Protection:** Resend transactional emails, sliding-window rate limiter (Upstash Redis + in-memory fallback), honeypot & timing spam guard

---

## Local Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   Copy `.env.example` to `.env.local` and supply your values:
   ```bash
   cp .env.example .env.local
   ```
   Required for database & admin features:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (server-only — never expose publicly)

   Optional integrations:
   - `RESEND_API_KEY` and `EMAIL_FROM` for transactional confirmation emails
   - `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` for distributed multi-instance rate limiting

3. **Apply Supabase database migrations**
   Execute both SQL migration files in order inside your Supabase SQL Editor or via Supabase CLI:
   - `supabase/migrations/0001_initial_schema.sql`
   - `supabase/migrations/0002_rls_policies.sql`

4. **Create the first Admin user**
   See [docs/ADMIN_AND_BACKUP.md](docs/ADMIN_AND_BACKUP.md) for creating an auth user in Supabase Auth and linking their UUID in `public.admin_accounts`.

5. **Run development server**
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000` for the public site and `http://localhost:3000/admin/login` for the private Admin CRM.

---

## Testing & Verification

```bash
# TypeScript type checking
npx tsc --noEmit

# Unit, security, validation, and branding audit tests
npm test

# Production build verification
npm run build

# ESLint check
npm run lint
```

---

## Deploying to Vercel

1. Push the repository to GitHub / GitLab / Bitbucket.
2. Import the project into Vercel.
3. Configure all environment variables from `.env.example` in **Vercel Project Settings -> Environment Variables**.
4. Set `NEXT_PUBLIC_SITE_URL` to your production domain (`https://...`) so Open Graph metadata, sitemap, and `robots.txt` resolve accurately.
5. Before opening to real public traffic, replace `NEXT_PUBLIC_DATA_CONTROLLER_LABEL`, `NEXT_PUBLIC_JURISDICTION_LABEL`, and `NEXT_PUBLIC_CONTACT_EMAIL`, and have legal counsel review `/privacy`, `/terms`, and `/disclaimer`.
