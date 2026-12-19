import Link from "next/link";
import { redirect } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { requireUserId } from "@/lib/auth";
import { listApplicationsForUser } from "@/lib/data";
import { companyNameOf, formatDate } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function ApplicationsPage() {
  const userId = await requireUserId();
  if (!userId) redirect("/sign-in");

  const applications = await listApplicationsForUser(userId);

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 pt-7">
        <section className="sheet p-6 pt-10 sm:p-8">
          <span className="pin" aria-hidden="true" />
          <h1 className="notice-title text-4xl">Your applications</h1>
          <p className="mt-2 max-w-[56ch] text-sm leading-relaxed text-ink/70">
            Only you can see this list. Open a role to re-read the notice, or
            head back to the board for more openings.
          </p>
          <Link href="/jobs" className="btn-ink mt-5">
            Browse the board
          </Link>
        </section>

        <div className="mt-6 space-y-5">
          {applications.length === 0 ? (
            <div className="sheet p-6 pt-8">
              <span className="pin" aria-hidden="true" />
              <p className="font-display text-2xl uppercase">
                No applications sent yet.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">
                Find a role that fits and apply; it takes about a minute.
              </p>
              <Link href="/jobs" className="btn-ink mt-4">
                See open roles
              </Link>
            </div>
          ) : (
            applications.map((application) => (
              <article key={application.id} className="sheet p-5 pt-7 sm:p-6">
                <span className="pin" aria-hidden="true" />
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.14em] text-ink/70 uppercase">
                      {application.jobs
                        ? companyNameOf({
                            company_name: application.jobs.company_name,
                            companies: application.jobs.companies,
                          })
                        : "Company"}
                    </p>
                    <h2 className="notice-title mt-1 text-2xl">
                      {application.jobs ? (
                        <Link
                          href={`/jobs/${application.job_id}`}
                          className="underline-offset-4 hover:underline hover:decoration-stamp hover:decoration-[3px]"
                        >
                          {application.jobs.title}
                        </Link>
                      ) : (
                        "Role"
                      )}
                    </h2>
                  </div>
                  <span className="text-xs text-ink/70">
                    Sent {formatDate(application.created_at)}
                  </span>
                </div>
                <p className="mt-3 border-t-2 border-dashed border-ink/25 pt-3 text-[15px] leading-relaxed whitespace-pre-line text-ink/85">
                  {application.message}
                </p>
              </article>
            ))
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
