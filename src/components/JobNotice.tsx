import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, MapPin } from "lucide-react";
import { companyNameOf, formatDate, formatSalary, type Job } from "@/lib/types";

type Props = {
  job: Job;
  tilt?: "left" | "right" | "none";
  delay?: number;
  animate?: boolean;
};

const tiltDeg = { left: "-0.9deg", right: "0.8deg", none: "0deg" };

export default function JobNotice({
  job,
  tilt = "none",
  delay = 0,
  animate = false,
}: Props) {
  const isNew = Date.now() - new Date(job.created_at).getTime() < 24 * 60 * 60 * 1000;

  return (
    <article
      className={`sheet group flex flex-col p-6 pt-8 ${animate ? "settle" : ""}`}
      style={
        {
          "--tilt": tiltDeg[tilt],
          "--delay": `${delay}ms`,
          transform: `rotate(${tiltDeg[tilt]})`,
        } as CSSProperties
      }
    >
      <span className="pin" aria-hidden="true" />
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <p className="truncate text-xs font-bold tracking-[0.12em] text-ink/70 uppercase">
            {companyNameOf(job)}
          </p>
          {isNew && (
            <span className="shrink-0 bg-mark px-1.5 py-0.5 text-[10px] font-bold tracking-[0.1em] text-ink uppercase">
              New
            </span>
          )}
        </div>
        <span className="shrink-0 text-xs text-ink/70">
          {formatDate(job.created_at)}
        </span>
      </div>

      <h3 className="notice-title mt-2 min-h-[1.9em] text-[1.65rem] sm:text-[1.8rem]">
        <Link
          href={`/jobs/${job.id}`}
          className="underline-offset-4 after:absolute after:inset-0 after:content-[''] hover:underline hover:decoration-stamp hover:decoration-[3px]"
        >
          {job.title}
        </Link>
      </h3>

      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink/75">
        <span className="inline-flex items-center gap-1">
          <MapPin className="size-3.5" aria-hidden="true" />
          {job.location}
        </span>
        <span className="font-bold text-ink">
          {formatSalary(job.salary, job.type)}
        </span>
      </div>

      <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-ink/75">
        {job.description}
      </p>

      <div className="mt-auto flex items-center justify-between gap-3 pt-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="stamp">{job.type}</span>
          {job.is_external && <span className="stamp stamp-ink">External</span>}
        </div>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.12em] uppercase">
          View job
          <ArrowRight className="size-3.5" aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}
