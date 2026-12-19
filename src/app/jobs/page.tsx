import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JobNotice from "@/components/JobNotice";
import SearchSlip from "@/components/SearchSlip";
import { listJobs } from "@/lib/data";
import { companyNameOf } from "@/lib/types";
import { normalizeJobType } from "@/lib/validation";

export const dynamic = "force-dynamic";

type Props = {
  searchParams: Promise<{ q?: string; location?: string; type?: string }>;
};

export default async function JobsPage({ searchParams }: Props) {
  const params = await searchParams;
  const q = (params.q ?? "").trim();
  const location = (params.location ?? "").trim();
  const type = normalizeJobType(params.type) ?? "";

  const allJobs = await listJobs();
  const needle = q.toLowerCase();
  const place = location.toLowerCase();
  const jobs = allJobs.filter((job) => {
    const matchesText =
      !needle ||
      job.title.toLowerCase().includes(needle) ||
      companyNameOf(job).toLowerCase().includes(needle) ||
      job.location.toLowerCase().includes(needle);
    const matchesLocation = !place || job.location.toLowerCase().includes(place);
    const matchesType = !type || job.type.toLowerCase() === type.toLowerCase();
    return matchesText && matchesLocation && matchesType;
  });

  const hasFilters = Boolean(q || location || type);

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 pt-7">
        <section className="sheet pt-10 p-6 sm:p-8">
          <span className="pin" aria-hidden="true" />
          <h1 className="notice-title text-4xl sm:text-5xl">
            All pinned notices
          </h1>
          <p className="mt-2 max-w-[54ch] text-[15px] leading-relaxed text-ink/75">
            Internships, first jobs and early-career roles. Filter by role,
            company, location or role type. The search slip below submits
            straight to this page.
          </p>
          <SearchSlip q={q} location={location} type={type} />
        </section>

        <div className="mt-8 flex items-center justify-between gap-4">
          <p className="text-sm text-paper/80">
            {jobs.length} {jobs.length === 1 ? "notice" : "notices"} on the
            board
            {q ? ` for “${q}”` : ""}
            {location ? ` around “${location}”` : ""}
            {type ? ` · ${type}` : ""}
          </p>
          {hasFilters && (
            <Link href="/jobs" className="board-link text-sm font-semibold">
              Clear filters
            </Link>
          )}
        </div>

        {jobs.length > 0 ? (
          <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {jobs.map((job, index) => (
              <JobNotice
                key={job.id}
                job={job}
                tilt={
                  index % 3 === 1 ? "left" : index % 3 === 2 ? "right" : "none"
                }
              />
            ))}
          </div>
        ) : (
          <div className="sheet mt-5 max-w-xl p-6 pt-8">
            <span className="pin" aria-hidden="true" />
            <p className="font-display text-2xl uppercase">
              No notices match that search.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">
              Try a shorter role name, another location, or clear the filters.
            </p>
            <Link href="/jobs" className="btn-ink mt-4">
              Show every notice
            </Link>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
