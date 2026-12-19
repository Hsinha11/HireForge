import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Globe, MapPin, Users } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JobNotice from "@/components/JobNotice";
import { getCompanyBySlug } from "@/lib/data";
import { isHttpUrl } from "@/lib/validation";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function CompanyPage({ params }: Props) {
  const { slug } = await params;
  const company = await getCompanyBySlug(slug);
  if (!company) notFound();

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 pt-7">
        <Link
          href="/companies"
          className="board-link inline-flex items-center gap-1.5 text-sm font-semibold"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to companies
        </Link>

        <section className="sheet mt-4 grid gap-8 p-6 pt-10 sm:p-9 md:grid-cols-[1.4fr_.9fr]">
          <span className="pin" aria-hidden="true" />
          <div>
            <h1 className="notice-title text-4xl sm:text-5xl">
              {company.name}
            </h1>
            <p className="mt-4 max-w-[62ch] text-[15.5px] leading-relaxed text-ink/80">
              {company.description}
            </p>
            {company.tags.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {company.tags.map((tag) => (
                  <span
                    key={tag}
                    className="border border-ink/35 px-2 py-0.5 text-[10px] font-bold tracking-[0.12em] text-ink/70 uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
          <dl className="space-y-4 border-t-2 border-dashed border-ink/25 pt-6 text-sm md:border-t-0 md:border-l-2 md:pt-0 md:pl-8">
            <div>
              <dt className="field-label">Location</dt>
              <dd className="mt-1 inline-flex items-center gap-1.5 font-semibold">
                <MapPin className="size-4" aria-hidden="true" />
                {company.location}
              </dd>
            </div>
            <div>
              <dt className="field-label">Team size</dt>
              <dd className="mt-1 inline-flex items-center gap-1.5 font-semibold">
                <Users className="size-4" aria-hidden="true" />
                {company.employees} employees
              </dd>
            </div>
            <div>
              <dt className="field-label">Website</dt>
              <dd className="mt-1">
                {isHttpUrl(company.website) ? (
                  <a
                    href={company.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-ink inline-flex items-center gap-1.5 font-semibold break-all"
                  >
                    <Globe className="size-4 shrink-0" aria-hidden="true" />
                    {company.website.replace(/^https?:\/\//, "")}
                  </a>
                ) : (
                  <span className="text-ink/70">{company.website}</span>
                )}
              </dd>
            </div>
          </dl>
        </section>

        <section className="mt-10" aria-labelledby="company-jobs">
          <div className="mb-5 flex items-end justify-between gap-4">
            <h2
              id="company-jobs"
              className="font-display text-3xl tracking-wide uppercase sm:text-4xl"
            >
              Open roles at {company.name}
            </h2>
            <span className="text-sm text-paper/80">
              {company.jobs.length}{" "}
              {company.jobs.length === 1 ? "notice" : "notices"}
            </span>
          </div>

          {company.jobs.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {company.jobs.map((job, index) => (
                <JobNotice
                  key={job.id}
                  job={job}
                  tilt={
                    index % 3 === 1
                      ? "left"
                      : index % 3 === 2
                        ? "right"
                        : "none"
                  }
                />
              ))}
            </div>
          ) : (
            <div className="sheet max-w-xl p-6 pt-8">
              <span className="pin" aria-hidden="true" />
              <p className="font-display text-2xl uppercase">
                No open roles pinned right now.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">
                Check back later, or browse other companies on the board.
              </p>
              <Link href="/companies" className="btn-ink mt-4">
                Browse companies
              </Link>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
