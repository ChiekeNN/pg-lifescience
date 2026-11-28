# PG Life Sciences — Connecting Minds, Shaping Futures.

Executive search consultancy website for **PG Life Sciences**, built with Next.js (App Router),
TypeScript, Tailwind CSS, Framer Motion, Zod, Drizzle ORM + PostgreSQL, Resend and Cloudflare
Turnstile.

---

## 1. Quick start

```bash
npm install
cp .env.example .env        # then fill in the values below
npx drizzle-kit push        # create / sync the PostgreSQL tables
npm run dev                 # http://localhost:3000
```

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
npm run build
```

---

## 2. Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | yes | PostgreSQL connection string used by Drizzle (`src/db/index.ts`). |
| `NEXT_PUBLIC_SITE_URL` | yes | Canonical URL for metadata, Open Graph tags, `sitemap.xml` and `robots.txt`. |
| `AUTH_SECRET` | yes (prod) | Signing secret for NextAuth / Auth.js sessions. Generate with `openssl rand -base64 32`. |
| `ADMIN_EMAIL` | no | Email of the seeded staff account (default `admin@pglifesciences.com`). |
| `ADMIN_PASSWORD` | no | Password of the seeded staff account (default `PGLS-Admin-2024`). Change for production. |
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
| Why Us copy and team bios | `src/content/whyUs.ts` |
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
   including any candidate CV (PDF/DOC/DOCX, max 5MB, stored as `bytea`) — and emails the team
   through Resend with an auto-reply to the sender.
3. The contact page variant adds the **“I am a”** selector (Employer / Candidate), the CV upload
   (shown only for candidates) and a GDPR consent checkbox.

---

## 6. Admin area

`/admin` is protected by Auth.js (NextAuth) with a credentials provider backed by the `users`
table. The account is seeded on first boot (and on the login page) using `ADMIN_EMAIL` /
`ADMIN_PASSWORD`.

* **Enquiries** — every submission, with status control (new → read → archived) and an
  authenticated CV download.
* **Placements** — create, edit, publish and delete the cards used on Success Stories.
* **Testimonials** — manage the quotes used across the site.
* **Stat values** — edit the numbers behind every count-up counter.

---

## 7. Deployment (Vercel)

1. Push the repository to GitHub and import it into Vercel.
2. Add a PostgreSQL provider (Neon, Supabase, Vercel Postgres) and set `DATABASE_URL`.
3. Add the environment variables from the table above (`AUTH_SECRET`, `NEXT_PUBLIC_SITE_URL`,
   `RESEND_API_KEY`, Turnstile keys, admin credentials).
4. Run `npx drizzle-kit push` against the production database (or use `drizzle-kit migrate` in
   CI) before the first deploy.
5. The admin account, testimonials, placements and stat values are seeded automatically on boot.

---

## 8. Accessibility & performance notes

* Full keyboard navigation, visible focus rings, skip link and labelled form controls.
* Colour pairs meet WCAG AA contrast on both the sand and navy surfaces.
* `prefers-reduced-motion` disables the letter animation, count-ups and reveal transitions.
* Fonts are served through `next/font` (self-hosted, no layout shift), images use
  `next/image`-friendly dimensions and lazy loading below the fold.
