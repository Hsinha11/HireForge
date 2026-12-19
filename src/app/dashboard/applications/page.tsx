import Link from "next/link";
import { redirect } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { requireUserId } from "@/lib/auth";
import { getOwnedCompany, listApplicationsForCompany } from "@/lib/data";
import { formatDate } from "@/lib/types";
import { ArrowLeft } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function CompanyApplicationsPage() {
  const userId = await requireUserId();
  if (!userId) redirect("/sign-in");

  const company = await getOwnedCompany(userId);
  if (!company) redirect("/companies/create");

  const applications = await listApplicationsForCompany(company.id);

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 pt-7">
        <Link
          href="/dashboard"
          className="board-link inline-flex items-center gap-1.5 text-sm font-semibold"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to dashboard
        </Link>

        <section className="sheet mt-4 p-6 pt-10 sm:p-8">
          <span className="pin" aria-hidden="true" />
          <h1 className="notice-title text-4xl">Applications received</h1>
          <p className="mt-2 text-sm text-ink/70">
            Every application sent to {company.name}&apos;s roles, newest first.
          </p>
        </section>

        <div className="mt-6 space-y-5">
          {applications.length === 0 ? (
            <div className="sheet p-6 pt-8">
              <span className="pin" aria-hidden="true" />
              <p className="font-display text-2xl uppercase">
                No applications yet.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">
                When someone applies to one of your roles, their note shows up
                here.
              </p>
            </div>
          ) : (
            applications.map((application) => (
              <article key={application.id} className="sheet p-5 pt-7 sm:p-6">
                <span className="pin" aria-hidden="true" />
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.14em] text-ink/70 uppercase">
                      {application.jobs?.title ?? "Role"}
                    </p>
                    <h2 className="notice-title mt-1 text-2xl">
                      {application.name}
                    </h2>
                  </div>
                  <span className="text-xs text-ink/70">
                    {formatDate(application.created_at)}
                  </span>
                </div>
                <a
                  href={`mailto:${application.email}`}
                  className="link-ink mt-2 inline-block text-sm font-semibold"
                >
                  {application.email}
                </a>
                <p className="mt-3 text-[15px] leading-relaxed whitespace-pre-line text-ink/85">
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
