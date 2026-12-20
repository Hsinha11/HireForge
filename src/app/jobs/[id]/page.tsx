import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { auth } from "@clerk/nextjs/server";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  CalendarDays,
  ExternalLink,
  MapPin,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ApplyModal from "@/components/ApplyModal";
import JobNotice from "@/components/JobNotice";
import CompanyMonogram from "@/components/CompanyMonogram";
import { getCompanyBySlug, getJobById, listJobs } from "@/lib/data";
import { getCurrentUserProfile } from "@/lib/auth";
import { companyNameOf, formatDate, formatSalary } from "@/lib/types";
import { isHttpUrl } from "@/lib/validation";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const job = await getJobById(id);
  if (!job) return { title: "Job not found — HireForge" };
  const company = companyNameOf(job);
  const description = job.description.slice(0, 155);
  return {
    title: `${job.title} at ${company} — HireForge`,
    description,
    openGraph: {
      type: "article",
      title: `${job.title} at ${company}`,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: `${job.title} at ${company}`,
      description,
    },
  };
}

export default async function JobPage({ params }: Props) {
  const { id } = await params;
  const job = await getJobById(id);
  if (!job) notFound();

  const { userId } = await auth();
  const profile = userId ? await getCurrentUserProfile() : null;
  const isExternal = job.is_external || job.posted_by === "admin";

  const [allJobs, company] = await Promise.all([
    listJobs(),
    job.companies?.slug ? getCompanyBySlug(job.companies.slug) : null,
  ]);

  const sameCompany = job.companies?.slug
    ? allJobs.filter(
        (item) =>
          item.id !== job.id && item.companies?.slug === job.companies?.slug
      )
    : [];
  const sameIds = new Set(sameCompany.map((item) => item.id));
  const related = [
    ...sameCompany,
    ...allJobs.filter((item) => item.id !== job.id && !sameIds.has(item.id)),
  ].slice(0, 3);

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 pt-7">
        <Link
          href="/jobs"
          className="board-link inline-flex items-center gap-1.5 text-sm font-semibold"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to jobs
        </Link>

        <div className="mt-4 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
          <article className="sheet p-6 pt-10 sm:p-9 sm:pt-12">
            <span className="pin" aria-hidden="true" />
            <div className="flex flex-wrap items-start justify-between gap-3">
              <p className="text-xs font-bold tracking-[0.14em] text-ink/70 uppercase">
                {companyNameOf(job)}
              </p>
              <div className="flex items-center gap-3">
                <span className="stamp">{job.type}</span>
                {isExternal && <span className="stamp stamp-ink">External</span>}
              </div>
            </div>

            <h1 className="notice-title mt-3 text-4xl sm:text-5xl">
              {job.title}
            </h1>

            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink/80 lg:hidden">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="size-4" aria-hidden="true" />
                {job.location}
              </span>
              <span className="font-bold text-ink">
                {formatSalary(job.salary, job.type)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="size-4" aria-hidden="true" />
                Posted {formatDate(job.created_at)}
              </span>
            </div>

            {isExternal ? (
              isHttpUrl(job.external_url ?? "") ? (
                <div className="mt-5 flex flex-col gap-4 border-y-2 border-dashed border-ink/25 py-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-[42ch] text-sm text-ink/70">
                    This listing lives on the company&apos;s own careers page.
                  </p>
                  <a
                    href={job.external_url!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-stamp w-full sm:w-auto"
                  >
                    Apply on the company site
                    <ExternalLink className="size-4" aria-hidden="true" />
                  </a>
                </div>
              ) : (
                <div className="mt-5 border-y-2 border-dashed border-ink/25 py-5">
                  <p className="text-sm font-semibold text-stamp">
                    This external listing has no valid application link.
                  </p>
                </div>
              )
            ) : profile ? (
              <div className="mt-5 flex flex-col gap-4 border-y-2 border-dashed border-ink/25 py-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-[42ch] text-sm text-ink/70">
                  Applying takes about a minute. Track it under My applications.
                </p>
                <ApplyModal
                  jobId={job.id}
                  jobTitle={job.title}
                  defaultName={profile.name}
                  defaultEmail={profile.email}
                  triggerClassName="btn-stamp w-full sm:w-auto"
                />
              </div>
            ) : (
              <div className="mt-5 flex flex-col gap-4 border-y-2 border-dashed border-ink/25 py-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-[42ch] text-sm text-ink/70">
                  Sign in to apply and keep track of this application.
                </p>
                <Link
                  href={`/sign-in?redirect_url=${encodeURIComponent(`/jobs/${job.id}`)}`}
                  className="btn-stamp w-full sm:w-auto"
                >
                  Sign in to apply
                </Link>
              </div>
            )}

            <section className="mt-6" aria-labelledby="role-details">
              <h2
                id="role-details"
                className="font-display text-2xl tracking-wide uppercase"
              >
                The notice
              </h2>
              <div className="mt-3 text-[15.5px] leading-relaxed whitespace-pre-line text-ink/85">
                {job.description}
              </div>
            </section>
          </article>

          <aside className="space-y-6 lg:sticky lg:top-6">
            <section className="sheet p-6" aria-labelledby="job-facts">
              <h2
                id="job-facts"
                className="font-display text-2xl tracking-wide uppercase"
              >
                Job details
              </h2>
              <dl className="mt-4 space-y-4 text-sm">
                <div>
                  <dt className="field-label">Salary</dt>
                  <dd className="mt-1 text-base font-bold">
                    {formatSalary(job.salary, job.type)}
                  </dd>
                </div>
                <div>
                  <dt className="field-label">Location</dt>
                  <dd className="mt-1 inline-flex items-center gap-1.5 font-semibold">
                    <MapPin className="size-4" aria-hidden="true" />
                    {job.location}
                  </dd>
                </div>
                <div>
                  <dt className="field-label">Role type</dt>
                  <dd className="mt-1 inline-flex items-center gap-1.5 font-semibold">
                    <Briefcase className="size-4" aria-hidden="true" />
                    {job.type}
                  </dd>
                </div>
                <div>
                  <dt className="field-label">Posted</dt>
                  <dd className="mt-1 inline-flex items-center gap-1.5 font-semibold">
                    <CalendarDays className="size-4" aria-hidden="true" />
                    {formatDate(job.created_at)}
                  </dd>
                </div>
              </dl>
            </section>

            {company && (
              <section className="sheet p-6" aria-labelledby="company-facts">
                <h2
                  id="company-facts"
                  className="font-display text-2xl tracking-wide uppercase"
                >
                  Company
                </h2>
                <div className="mt-4 flex items-center gap-3">
                  <CompanyMonogram name={company.name} />
                  <p className="font-display text-2xl leading-none tracking-wide uppercase">
                    {company.name}
                  </p>
                </div>
                <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-ink/75">
                  {company.description}
                </p>
                <Link
                  href={`/companies/${company.slug}`}
                  className="link-ink mt-4 inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.12em] uppercase"
                >
                  View company profile
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </section>
            )}
          </aside>
        </div>

        {related.length > 0 && (
          <section className="mt-12" aria-labelledby="related-heading">
            <div className="mb-5 flex items-end justify-between gap-4">
              <h2
                id="related-heading"
                className="font-display text-3xl tracking-wide uppercase sm:text-4xl"
              >
                More on the board
              </h2>
              <Link href="/jobs" className="board-link text-sm font-semibold">
                See all jobs
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item, index) => (
                <JobNotice
                  key={item.id}
                  job={item}
                  tilt={index === 1 ? "left" : index === 2 ? "right" : "none"}
                />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
