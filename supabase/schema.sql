-- HireForge schema for Supabase (Postgres)
-- Run this in the Supabase SQL editor on a fresh project before seeding/running the app.
-- All reads and writes go through server-side Next.js code using the service-role key,
-- so the tables are locked down for anon/authenticated clients.

create extension if not exists pgcrypto;

create table if not exists public.companies (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  website text not null,
  location text not null,
  employees text not null,
  tags text[] not null default '{}',
  description text not null,
  owner_id text not null unique, -- Clerk user id of the company owner
  created_at timestamptz not null default now()
);

create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  type text not null,
  location text not null,
  description text not null,
  salary integer not null check (salary >= 0),
  company_id uuid references public.companies(id) on delete cascade,
  company_name text,
  is_external boolean not null default false,
  external_url text,
  posted_by text not null default 'company' check (posted_by in ('company', 'admin')),
  admin_id text,
  created_at timestamptz not null default now(),
  constraint jobs_posting_kind check (
    (posted_by = 'company' and is_external = false and company_id is not null)
    or (
      posted_by = 'admin'
      and is_external = true
      and company_id is null
      and company_name is not null
      and external_url is not null
    )
  )
);

create index if not exists jobs_created_at_idx on public.jobs (created_at desc);
create index if not exists jobs_company_id_idx on public.jobs (company_id);
create index if not exists jobs_posted_by_idx on public.jobs (posted_by);

create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references public.jobs(id) on delete cascade,
  applicant_id text not null, -- Clerk user id of the applicant
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now(),
  unique (job_id, applicant_id)
);

create index if not exists applications_applicant_id_idx on public.applications (applicant_id);
create index if not exists applications_job_id_idx on public.applications (job_id);

-- Lock the tables down: no anon/authenticated access, server routes use the service-role key.
alter table public.companies enable row level security;
alter table public.jobs enable row level security;
alter table public.applications enable row level security;

revoke all on public.companies from anon, authenticated;
revoke all on public.jobs from anon, authenticated;
revoke all on public.applications from anon, authenticated;
