"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ExternalLink, Trash2 } from "lucide-react";
import { formatDate, formatSalary, type Job } from "@/lib/types";
import { isHttpUrl } from "@/lib/validation";

export default function AdminJobList({ jobs }: { jobs: Job[] }) {
  const router = useRouter();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState("");

  async function handleDelete(id: string) {
    if (!window.confirm("Delete this external role from the board?")) return;
    setBusyId(id);
    setError("");
    try {
      const response = await fetch(`/api/admin/jobs/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        const data = (await response.json()) as { error?: string };
        setError(data.error ?? "Failed to delete job");
        return;
      }
      router.refresh();
    } catch {
      setError("Network error — could not delete the role. Try again.");
    } finally {
      setBusyId(null);
    }
  }

  if (jobs.length === 0) {
    return (
      <div className="sheet p-6 pt-8">
        <span className="pin" aria-hidden="true" />
        <p className="font-display text-2xl uppercase">
          No external roles pinned yet.
        </p>
        <p className="mt-2 text-sm leading-relaxed text-ink/70">
          Use the form to add a hand-picked external opening.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {error && (
        <p
          role="alert"
          className="border-2 border-stamp bg-stamp/10 px-3 py-2 text-sm font-semibold text-stamp"
        >
          {error}
        </p>
      )}
      {jobs.map((job) => (
        <article key={job.id} className="sheet p-5 pt-7 sm:p-6">
          <span className="pin" aria-hidden="true" />
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="flex flex-wrap gap-x-2 text-[11px] font-bold tracking-[0.14em] text-ink/70 uppercase">
                <span>{job.company_name}</span>
                <span>{job.location}</span>
              </p>
              <h3 className="notice-title mt-1 text-2xl">
                <Link
                  href={`/jobs/${job.id}`}
                  className="underline-offset-4 hover:underline hover:decoration-stamp hover:decoration-[3px]"
                >
                  {job.title}
                </Link>
              </h3>
            </div>
            <span className="stamp">{job.type}</span>
          </div>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink/75">
            <span className="font-bold text-ink">
              {formatSalary(job.salary, job.type)}
            </span>
            <span>Posted {formatDate(job.created_at)}</span>
            <span className="stamp stamp-ink">External</span>
          </div>
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-ink/75">
            {job.description}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Link href={`/jobs/${job.id}`} className="btn-outline">
              View notice
            </Link>
            {isHttpUrl(job.external_url ?? "") && (
              <a
                href={job.external_url!}
                target="_blank"
                rel="noopener noreferrer"
                className="link-ink inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.12em] uppercase"
              >
                Apply link
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              className="btn-outline ml-auto text-stamp"
              onClick={() => handleDelete(job.id)}
              disabled={busyId === job.id}
            >
              <Trash2 className="size-3.5" aria-hidden="true" />
              {busyId === job.id ? "Deleting…" : "Delete"}
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
