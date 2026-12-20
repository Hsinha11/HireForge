# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Jobseekers** — early-career software/design candidates (0–3 years experience) in India looking for first or next roles at startups and small product companies.
- **Companies** — Indian startups and small teams that need a lightweight way to publish roles and read applicants without an enterprise ATS.
- **Admin (curator)** — site operator who posts hand-picked external job listings (with external apply URLs) alongside company-posted roles.

## Product Purpose

HireForge is a focused job board for early-career tech roles in India. It lets companies create a profile, post jobs, and review applications; lets jobseekers browse, search, and apply; and lets an admin curate external listings so the board stays useful even before many companies sign up. Success means a jobseeker can find a relevant early-career role and apply in under two minutes, and a company can publish a role and read applicants without leaving the site.

## Positioning

A small, curated board for the start of a career in Indian tech — not an everything board. Admin-curated external listings sit next to first-party company postings so the board has real, hand-checked roles from day one, and every role is framed around early-career fit rather than requiring years of experience.

## Operating Context

- Users are on mobile web as often as desktop; sessions are short and task-focused (scan listings, apply, check applicants).
- Jobseeker flow: sign in with Clerk → browse/search jobs → open job → apply with name, email, and message → see own applications.
- Company flow: sign in → create company profile (name, slug, website, location, employees, tags, description) → post jobs (title, type, location, salary in INR, description) → view applications received for their jobs.
- Admin flow: sign in with an admin email → post external jobs (including external apply URL) → view and delete admin-posted jobs.
- Salaries are displayed in INR with Indian formatting.

## Capabilities and Constraints

- Three roles are kept: jobseeker, company, admin.
- Next.js 15 App Router, React 19, TypeScript, Tailwind CSS v4, Clerk auth, Supabase Postgres. Deployed target is Vercel.
- One backend/data path only: Supabase accessed through server-side Next.js code with Clerk-authenticated, ownership-checked API routes. The legacy Fastify + Prisma backend is retired.
- Company ownership and admin rights must be enforced server-side from trusted data (not client-writable metadata). Applicants may only see their own applications; a company may only see applications to its own jobs.
- Existing Supabase tables (`companies`, `jobs`, `applications`) and their migration SQL must be captured in the repo.
- Niche chosen on the user's behalf: early-career tech roles in India.

## Brand Commitments

- Product name stays **HireForge** in the UI, README, package metadata, and logo alt text. (Repo/package currently say `jobboard`; fix the mismatch, don't rename the product.)
- Existing logo assets live in `public/` (`logo.webp`, `logo-optimized.png`, icons, manifest). Visual identity is open to redesign; keep the HireForge name.
- Homepage testimonials in `src/app/page.tsx` are invented placeholders. Do not present fabricated testimonials, user counts, or benchmark claims as real.

## Evidence on Hand

- Real assets: brand logo and icon set in `public/`, site manifest.
- Seed content: `scripts/seed.ts` fills the board with 14 fictional companies across 11 Indian cities plus remote, 28 company-posted roles and 9 curated external listings (illustrative only).
- No real users, real testimonials, press, or performance benchmarks exist. README screenshots in `docs/screenshots/` are real captures of the seeded board.

## Product Principles

1. **Early-career first** — role copy, filters, and examples speak to people getting their first or second job, not senior hires.
2. **Trust through curation** — external listings are clearly marked as external, and the board never fakes social proof.
3. **Two-minute apply** — browsing and applying stay fast, legible, and mobile-first.
4. **One source of truth** — one data layer, one auth model, server-enforced ownership; no dead backends or commented-out code.
5. **Quiet craft** — the interface should feel designed for this product, not assembled from default templates.
