# HireForge

A focused job board for early-career tech roles in India — internships and 0–3 year roles at startups and product teams, plus hand-picked external openings.

**Live:** [hireforge-harianant-sinhas-projects.vercel.app](https://hireforge-harianant-sinhas-projects.vercel.app)

![HireForge home page](docs/screenshots/home.webp)

## Try it without an account

Everything below is public and seeded with illustrative sample listings (fictional companies, `.example` domains):

- **The board** — [`/jobs`](https://hireforge-harianant-sinhas-projects.vercel.app/jobs) lists every open notice and filters by role, company, location or role type. Filtering happens in the browser as you type (the URL still updates so filters can be shared), search matches are highlighted in marker yellow, and the location field autocompletes cities from the pin map (including aliases like "bangalore" or "gurgaon") plus remote.
- **A job notice** — open any card to read the full listing with salary in INR, role facts, the company card and related notices. Applying asks you to sign in first.
- **The board count** — chalk tally marks on the green board at the bottom of the hero count open notices, companies hiring and cities covered, straight from the database.
- **Where the notices are** — the home page pins every open notice to its city on a map of India; each pin filters the board.
- **Company directory** — [`/companies`](https://hireforge-harianant-sinhas-projects.vercel.app/companies) and each company profile show the team, tags and open roles.
- **Sharable previews** — every notice has its own generated Open Graph card, so links shared on WhatsApp or LinkedIn show the role and salary.

Signing in with Clerk unlocks applying to jobs, the company dashboard (create a profile, post roles, read applicants) and the admin page for curated external listings.

## Screenshots

| | |
| --- | --- |
| ![Jobs board](docs/screenshots/jobs.webp) | ![Job notice](docs/screenshots/job.webp) |
| ![Company profile](docs/screenshots/company.webp) | ![India pin map](docs/screenshots/map.webp) |
| ![Company directory](docs/screenshots/companies.webp) | ![Mobile home](docs/screenshots/mobile-home.webp) |

## What it does

- **Jobseekers** browse and filter jobs, open a notice, apply with their account, and track their own applications.
- **Companies** create one company profile, post roles, and read applications sent to their jobs.
- **Admin** (emails listed in `ADMIN_EMAILS`) pins hand-picked external roles that link out to the company's own application page.

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS v4, self-hosted Anton + Barlow
- Clerk for authentication
- Supabase (Postgres) as the single data store
- Dynamic Open Graph images generated with `next/og`
- Deployable to Vercel

## Setup

Requires Node.js 18+.

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a Supabase project and run [`supabase/schema.sql`](supabase/schema.sql) in the SQL editor. It creates `companies`, `jobs`, and `applications`, enables row-level security, and revokes anon/authenticated access — the app only talks to Supabase from server-side code with the service-role key.

3. Create a Clerk application and copy its keys.

4. Configure environment variables:

   ```bash
   cp .env.example .env
   ```

   | Variable | Where to find it |
   | --- | --- |
   | `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk dashboard → API keys |
   | `CLERK_SECRET_KEY` | Clerk dashboard → API keys |
   | `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Project Settings → API |
   | `SUPABASE_SERVICE_ROLE_KEY` | Supabase → Project Settings → API (secret; server-only) |
   | `ADMIN_EMAILS` | Comma-separated Clerk account emails allowed into `/admin` |
   | `NEXT_PUBLIC_SITE_URL` | Optional; canonical URL used for Open Graph metadata (Vercel's production URL is used automatically) |

5. (Optional) Seed illustrative sample data — 14 companies across 11 cities and remote, 28 company-posted roles and 9 curated external listings. All seed companies and URLs are fictional (`.example` domains):

   ```bash
   npm run seed
   ```

6. Run the app:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Run the production server |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |
| `npm run seed` | Replace the illustrative sample companies and jobs (37 listings) |

## Security model

- All Supabase reads and writes happen in server components or route handlers via `src/lib/supabase.ts` (service-role key). The browser never receives a Supabase key.
- Tables have RLS enabled with no anon/authenticated policies, so the database is denied to anyone with only the project URL and anon key.
- API routes authenticate with Clerk on every request.
- Company ownership comes from `companies.owner_id` (server-set to the Clerk user id), never from client-writable metadata. A company can only see applications for its own jobs.
- Jobseekers can only see applications where `applicant_id` matches their Clerk user id.
- Admin access is checked server-side against `ADMIN_EMAILS` using the user's primary Clerk email.
- Forms are validated and length-limited in `src/lib/validation.ts`; API responses do not echo internal error objects.

## Routes

| Route | Access | Purpose |
| --- | --- | --- |
| `/` | Public | Landing page with board stats, latest jobs, search and the city map |
| `/jobs`, `/jobs/[id]` | Public | Browse, filter and read job notices; applying requires sign-in |
| `/companies`, `/companies/[slug]` | Public | Company directory and profiles |
| `/companies/create` | Signed in | Create the user's company profile (one per account) |
| `/dashboard` | Signed-in company owner | Post roles and see the company's pinned roles |
| `/dashboard/applications` | Signed-in company owner | Applications received for the company's jobs |
| `/applications` | Signed in | The user's own sent applications |
| `/admin` | Admin emails | Post and delete external roles |
| `/opengraph-image`, `/jobs/[id]/opengraph-image` | Public | Generated 1200×630 link-preview cards |

## Project structure

```
src/
  app/                  pages, API routes, layout, middleware, Open Graph images
  assets/og/            TTF fonts used by next/og image generation
  components/           Navbar, Footer, JobNotice, IndiaPinMap, forms, admin components, UI primitives
  lib/
    auth.ts             Clerk + admin helpers
    supabase.ts         server-only service-role Supabase client
    data.ts             server-side queries
    job-stats.ts        board stats + city counts for the map and home page
    og.ts               shared colors and font loader for Open Graph images
    validation.ts       input helpers
    types.ts            shared types and formatters
  middleware.ts         Clerk route protection
docs/screenshots/       screenshots used in this README
public/fonts/           self-hosted Anton + Barlow (WOFF2)
supabase/schema.sql     tables, constraints, indexes, RLS lock-down
scripts/seed.ts         fictional sample data seed
PRODUCT.md              product truth
```
