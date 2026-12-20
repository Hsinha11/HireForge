import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SearchSlip from "@/components/SearchSlip";
import JobNotice from "@/components/JobNotice";
import IndiaPinMap from "@/components/IndiaPinMap";
import { listJobs } from "@/lib/data";
import { boardStats } from "@/lib/job-stats";
import { ArrowRight } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const jobs = await listJobs();
  const stats = boardStats(jobs);
  const top = jobs.slice(0, 2);
  const fresh = jobs.slice(2, 5);

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 pt-7">
        <div className="grid items-start gap-6 lg:grid-cols-[1.35fr_.85fr]">
          <section className="sheet pt-10 p-6 sm:p-9">
            <span className="pin pin-drop" aria-hidden="true" />
            <h1 className="notice-title text-[clamp(2.9rem,7.4vw,5.4rem)]">
              First jobs,{" "}
              <span className="hl">pinned</span>{" "}
              fresh daily.
            </h1>
            <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-ink/75 sm:text-lg">
              Early-career tech roles at Indian startups and product teams:
              internships and 0–3 year roles, plus hand-picked external
              openings.
            </p>
            <SearchSlip />
            {jobs.length > 0 && (
              <div className="mt-6 grid grid-cols-3 gap-4 border-t-2 border-dashed border-ink/25 pt-4">
                <div>
                  <p className="font-display text-3xl leading-none sm:text-4xl">
                    {stats.jobs}
                  </p>
                  <p className="mt-1.5 text-[11px] font-bold tracking-[0.14em] text-ink/70 uppercase">
                    Open notices
                  </p>
                </div>
                <div className="border-l-2 border-dashed border-ink/20 pl-4">
                  <p className="font-display text-3xl leading-none sm:text-4xl">
                    {stats.companies}
                  </p>
                  <p className="mt-1.5 text-[11px] font-bold tracking-[0.14em] text-ink/70 uppercase">
                    Companies hiring
                  </p>
                </div>
                <div className="border-l-2 border-dashed border-ink/20 pl-4">
                  <p className="font-display text-3xl leading-none sm:text-4xl">
                    {stats.cities}
                  </p>
                  <p className="mt-1.5 text-[11px] font-bold tracking-[0.14em] text-ink/70 uppercase">
                    Cities &amp; remote
                  </p>
                </div>
              </div>
            )}
          </section>

          <aside className="flex flex-col gap-5">
            {top.length > 0 ? (
              top.map((job, index) => (
                <div key={job.id} className={index === 1 ? "lg:ml-3" : ""}>
                  <JobNotice
                    job={job}
                    tilt={index === 0 ? "left" : "right"}
                    delay={120 + index * 90}
                    animate
                  />
                </div>
              ))
            ) : (
              <div className="sheet pt-8 p-6">
                <span className="pin" aria-hidden="true" />
                <p className="font-display text-2xl uppercase">
                  The board is empty, for now.
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">
                  No notices posted yet. If you are hiring, post the first
                  early-career job.
                </p>
                <Link href="/dashboard" className="btn-ink mt-4">
                  Post a job
                </Link>
              </div>
            )}
          </aside>
        </div>

        {fresh.length > 0 && (
          <section className="mt-10" aria-labelledby="fresh-heading">
            <div className="mb-5 flex items-end justify-between gap-4">
              <h2
                id="fresh-heading"
                className="font-display text-3xl tracking-wide uppercase sm:text-4xl"
              >
                Fresh on the board
              </h2>
              <Link
                href="/jobs"
                className="board-link inline-flex items-center gap-1.5 text-sm font-semibold"
              >
                See all jobs
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {fresh.map((job, index) => (
                <JobNotice
                  key={job.id}
                  job={job}
                  tilt={index === 1 ? "left" : index === 2 ? "right" : "none"}
                  delay={360 + index * 90}
                  animate
                />
              ))}
            </div>
          </section>
        )}

        <IndiaPinMap jobs={jobs} />

        <section className="sheet mt-12 grid gap-8 p-6 sm:p-8 md:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl tracking-wide uppercase">
              Looking for your first role?
            </h2>
            <p className="mt-2 max-w-[52ch] text-[15px] leading-relaxed text-ink/75">
              Search the board, open a notice to read the full description, and
              apply with your account. Every application you send stays listed
              on your applications page.
            </p>
            <Link href="/jobs" className="btn-outline mt-5">
              Browse the board
            </Link>
          </div>
          <div className="border-t-2 border-dashed border-ink/25 pt-8 md:border-t-0 md:border-l-2 md:pt-0 md:pl-8">
            <h2 className="font-display text-2xl tracking-wide uppercase">
              Hiring early-career talent?
            </h2>
            <p className="mt-2 max-w-[52ch] text-[15px] leading-relaxed text-ink/75">
              Create a company profile, post jobs to the board, and read
              every application in one place. No ATS required.
            </p>
            <Link href="/dashboard" className="btn-ink mt-5">
              Post a job
            </Link>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
