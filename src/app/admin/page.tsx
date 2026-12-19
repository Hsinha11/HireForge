import { redirect } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AdminJobPosting from "@/components/admin/AdminJobPosting";
import AdminJobList from "@/components/admin/AdminJobList";
import { isAdmin, requireUserId } from "@/lib/auth";
import { listAdminJobs } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const userId = await requireUserId();
  if (!userId) redirect("/sign-in");
  if (!(await isAdmin())) redirect("/");

  const jobs = await listAdminJobs();

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 pt-7">
        <section className="sheet p-6 pt-10 sm:p-8">
          <span className="pin" aria-hidden="true" />
          <h1 className="notice-title text-4xl">Admin board</h1>
          <p className="mt-2 max-w-[56ch] text-sm leading-relaxed text-ink/70">
            Hand-pick external early-career openings and send applicants
            straight to the company&apos;s own application page.
          </p>
        </section>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[.95fr_1.35fr]">
          <section className="sheet p-6 pt-8">
            <span className="pin" aria-hidden="true" />
            <h2 className="notice-title text-3xl">Pin an external role</h2>
            <AdminJobPosting />
          </section>

          <section aria-labelledby="admin-jobs">
            <div className="mb-5 flex items-end justify-between gap-4">
              <h2
                id="admin-jobs"
                className="font-display text-3xl tracking-wide uppercase"
              >
                External roles pinned
              </h2>
              <span className="text-sm text-paper/80">
                {jobs.length} {jobs.length === 1 ? "notice" : "notices"}
              </span>
            </div>
            <AdminJobList jobs={jobs} />
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
