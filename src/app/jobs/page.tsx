import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JobsBrowser from "@/components/JobsBrowser";
import { listJobs } from "@/lib/data";
import { LOCATION_SUGGESTIONS } from "@/lib/job-stats";
import { normalizeJobType } from "@/lib/validation";

export const dynamic = "force-dynamic";

type Props = {
  searchParams: Promise<{ q?: string; location?: string; type?: string }>;
};

export default async function JobsPage({ searchParams }: Props) {
  const params = await searchParams;
  const allJobs = await listJobs();

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 pt-7">
        <JobsBrowser
          jobs={allJobs}
          suggestions={LOCATION_SUGGESTIONS}
          initialFilters={{
            q: (params.q ?? "").trim(),
            location: (params.location ?? "").trim(),
            type: normalizeJobType(params.type) ?? "",
          }}
        />
      </main>
      <Footer />
    </>
  );
}
