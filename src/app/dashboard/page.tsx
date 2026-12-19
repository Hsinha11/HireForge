import Link from "next/link";
import { redirect } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JobNotice from "@/components/JobNotice";
import NewJobForm from "./NewJobForm";
import { requireUserId } from "@/lib/auth";
import { getOwnedCompany } from "@/lib/data";
import { ArrowRight } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const userId = await requireUserId();
  if (!userId) redirect("/sign-in");

  const company = await getOwnedCompany(userId);
  if (!company) redirect("/companies/create");

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 pt-7">
        <section className="sheet p-6 pt-10 sm:p-8">
          <span className="pin" aria-hidden="true" />
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="notice-title text-4xl">
                {company.name} dashboard
              </h1>
              <p className="mt-2 text-sm text-ink/70">
                Public page:{" "}
                <Link
                  href={`/companies/${company.slug}`}
                  className="link-ink font-semibold"
                >
                  /companies/{company.slug}
                </Link>
              </p>
            </div>
            <Link href="/dashboard/applications" className="btn-outline">
              Applications received
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[.95fr_1.35fr]">
          <section className="sheet p-6 pt-8">
            <span className="pin" aria-hidden="true" />
            <h2 className="notice-title text-3xl">Pin a new role</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">
              It appears on the board and on your company page immediately.
            </p>
            <NewJobForm />
          </section>

          <section aria-labelledby="company-roles">
            <div className="mb-5 flex items-end justify-between gap-4">
              <h2
                id="company-roles"
                className="font-display text-3xl tracking-wide uppercase"
              >
                Roles you pinned
              </h2>
              <span className="text-sm text-paper/80">
                {company.jobs.length}{" "}
                {company.jobs.length === 1 ? "notice" : "notices"}
              </span>
            </div>

            {company.jobs.length > 0 ? (
              <div className="grid gap-5 sm:grid-cols-2">
                {company.jobs.map((job, index) => (
                  <JobNotice
                    key={job.id}
                    job={job}
                    tilt={index % 2 === 1 ? "right" : "left"}
                  />
                ))}
              </div>
            ) : (
              <div className="sheet p-6 pt-8">
                <span className="pin" aria-hidden="true" />
                <p className="font-display text-2xl uppercase">
                  No roles pinned yet.
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">
                  Use the form to pin your first early-career role.
                </p>
              </div>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
