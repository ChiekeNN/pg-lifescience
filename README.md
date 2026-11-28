# PG Life Sciences — Connecting Minds, Shaping Futures.

Executive search consultancy website for **PG Life Sciences**, built with Next.js (App Router),
TypeScript, Tailwind CSS, Framer Motion, Zod, Drizzle ORM + PostgreSQL, Resend and Cloudflare
Turnstile.

---

## 1. Quick start

```bash
npm install
cp .env.example .env        # fill in database and admin values when those features are needed
# npx drizzle-kit push      # review and sync tables only when a database is configured
npm run dev                 # http://localhost:3000
```

With no `DATABASE_URL`, the public pages can still be built and viewed. Content falls back to the
local seed data; enquiry forms and staff sign-in are unavailable, and `/api/health` returns 503.
Visitors are directed to email or telephone instead, and no enquiry is silently discarded.

Production build:

```bash
npm run build
npm run start
```

Quality gates used before every release:

```bash
npx next typegen
npm exec tsc -- --noEmit
npm run lint
npm test
npm run build
```

---

## 2. Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | for database features | PostgreSQL connection string used by Drizzle (`src/db/index.ts`); omit for public-only mode. |
| `NEXT_PUBLIC_SITE_URL` | recommended | Canonical URL for metadata, Open Graph tags, `sitemap.xml` and `robots.txt`. |
| `AUTH_SECRET` | for admin | Unique signing secret of at least 32 characters for NextAuth / Auth.js sessions. Generate with `openssl rand -base64 32`. |
| `ADMIN_EMAIL` | for first admin | Email of the initial staff account; there is no default. |
| `ADMIN_PASSWORD` | for first admin | Unique password of at least 12 characters for the initial staff account; there is no default. |
| `RESEND_API_KEY` | no | Resend API key. Without it, enquiries are still saved and emailed alerts are skipped. |
| `RESEND_FROM_EMAIL` | no | From address for notification + auto-reply emails. |
| `RESEND_TO_EMAIL` | no | Where enquiry notifications are delivered (default `info@pglifesciences.com`). |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | no | Cloudflare Turnstile site key. Without it the widget is skipped. |
| `TURNSTILE_SECRET_KEY` | no | Cloudflare Turnstile secret used for server-side verification. |

---

## 3. Project structure

```
src/
├── app/
│   ├── layout.tsx                  # fonts, metadata, OG tags, Organization JSON-LD
│   ├── page.tsx                    # Home
│   ├── globals.css                 # design tokens (Tailwind v4 @theme)
│   ├── sectors-and-services/page.tsx
│   ├── why-us/page.tsx
│   ├── success-stories/page.tsx
│   ├── contact/page.tsx
│   ├── admin/
│   │   ├── login/                   # staff sign-in (Auth.js credentials)
│   │   └── (dashboard)/             # guarded admin area
│   │       ├── page.tsx             # overview
│   │       ├── enquiries/page.tsx
│   │       ├── placements/page.tsx
│   │       ├── testimonials/page.tsx
│   │       └── stats/page.tsx
│   ├── api/
│   │   ├── contact/route.ts         # form endpoint (validation, Turnstile, Resend)
│   │   ├── auth/[...nextauth]/route.ts
│   │   ├── admin/enquiries/[id]/cv/route.ts  # authenticated CV download
│   │   └── health/route.ts
│   ├── sitemap.ts / robots.ts
│   └── instrumentation.ts           # seeds the database on boot
├── components/
│   ├── layout/       # Header (sticky + mobile menu), Footer, Logo, SiteChrome
│   ├── ui/           # AnimatedHeadline, StatCounter, Reveal, SectionHeading, ActionLink
│   ├── cards/        # SectorCard, ServiceCard, ProcessStep, TeamCard, PlacementCard
│   ├── forms/        # ConsultantForm, Turnstile
│   └── sections/     # PageHero, StatBand, TestimonialCarousel, RegionBar, CTASection
├── content/          # all page copy: home, sectors, whyUs, successStories, contact,
│                     # testimonials, stats
├── db/
│   ├── index.ts      # Drizzle client
│   └── schema.ts     # enquiries, placements, testimonials, site_stats, auth tables
├── lib/
│   ├── siteConfig.ts # brand, contact details, navigation
│   ├── validation.ts # Zod schemas shared by client and server
│   ├── email.ts      # Resend notification + auto-reply
│   ├── auth.ts       # Auth.js configuration
│   ├── seed.ts       # idempotent seeding
│   └── stats.ts      # stat values with fallback to content/stats.ts
└── types/next-auth.d.ts
```

---

## 4. Editing content

| What | Where |
| --- | --- |
| Header/footer copy, phone, email, address, LinkedIn | `src/lib/siteConfig.ts` |
| Home page copy | `src/content/home.ts` |
| Sectors, services, process steps | `src/content/sectors.ts` |
| Why Us copy, team bios and portrait placeholder flags | `src/content/whyUs.ts` |
| Success Stories copy and placement seeds | `src/content/successStories.ts` |
| Contact page copy | `src/content/contact.ts` |
| Testimonial seed quotes | `src/content/testimonials.ts` |
| Stat counter values (placeholders) | `src/content/stats.ts` |

> **Stat counters are placeholders.** The four counters on Home and Sectors and Services
> (search success rate, weeks to fill, placements, countries) and the three counters on Success
> Stories (senior leaders placed, recruitment audits, years of experience) ship with sensible
> placeholder numbers. Replace them either in `src/content/stats.ts` or, at any time, in
> **/admin → Stat values**.

---

## 5. The consultant form

1. `ConsultantForm` (React Hook Form + Zod) validates on the client.
2. `POST /api/contact` re-validates the payload with the shared Zod schema, verifies the
   Cloudflare Turnstile token (skipped when no secret key is configured), stores the enquiry —
   including any candidate CV (PDF/DOC/DOCX, max 4 MB, stored as `bytea`) — and emails the team
   through Resend with an auto-reply to the sender.
3. The contact page variant adds the **“I am a”** selector (Employer / Candidate), the CV upload
   (shown only for candidates) and a GDPR consent checkbox.

---

## 6. Admin area

`/admin` is protected by Auth.js (NextAuth) with a credentials provider backed by the `users`
table. When the table has no users, the first account is seeded on boot (and on the login page)
only if both `ADMIN_EMAIL` and a unique `ADMIN_PASSWORD` of at least 12 characters are set.
Credentials are never printed to logs. Changing these variables later does **not** update an
existing user: rotate that user's password in the database using the application's password
hashing format. If an older installation used the formerly documented default password, rotate it
before exposing the site.

* **Enquiries** — every submission, with status control (new → read → archived) and an
  authenticated CV download.
* **Placements** — create, edit, publish and delete the cards used on Success Stories.
* **Testimonials** — manage the quotes used across the site.
* **Stat values** — edit the numbers behind every count-up counter.

---

## 7. Deployment (Vercel)

1. Push the repository to GitHub and import the repository root into Vercel as a Next.js project.
   Set `NEXT_PUBLIC_SITE_URL` to the intended canonical URL.
2. For a public-only deployment, leave `DATABASE_URL` unset. Public pages will use local content,
   while online enquiries, staff sign-in and database health checks remain unavailable.
3. To enable those features later, choose a dedicated PostgreSQL database (for example, Neon or
   Supabase) and configure `DATABASE_URL`, a unique `AUTH_SECRET`, and the initial admin credentials
   in Vercel. Configure separate preview and production databases where possible. Add Resend and
   Turnstile values if those integrations are required.
4. From a trusted environment, set `DATABASE_URL` to the intended database (or put it in `.env`)
   and run `npx drizzle-kit push`. Review the proposed changes and back up any existing database
   first; never point this at an unrelated production database. Drizzle filters introspection to
   the table names in `drizzle.config.ts`; an existing table with one of those names can still be
   changed, so use a dedicated database. Tables enable RLS without public policies, denying roles
   such as Supabase's `anon` and `authenticated`. The server's database role must own the tables
   or otherwise bypass RLS; never expose its credentials to the browser.
5. Redeploy after configuring the variables. The admin account (when its credentials are set),
   testimonials, placements and stat values are seeded on boot. `/api/health` returns 200 when
   the database is reachable and 503 while no database is configured.
6. Site imagery is bundled in `public/images`; see `public/images/ATTRIBUTION.md` for its
   provenance. The laboratory imagery and team portraits are AI-generated illustrations, not
   photographs of actual PG Life Sciences staff or offices. Replace the team portraits, bios,
   testimonials and statistics with approved content before presenting them as authentic.

---

## 8. Accessibility & performance notes

* Full keyboard navigation, visible focus rings, skip link and labelled form controls.
* Colour pairs meet WCAG AA contrast on both the sand and navy surfaces.
* `prefers-reduced-motion` disables the letter animation, count-ups and reveal transitions.
* Fonts are served through `next/font` (self-hosted, no layout shift), images use
  `next/image`-friendly dimensions and lazy loading below the fold.
