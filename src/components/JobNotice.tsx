import Link from "next/link";
import type { CSSProperties } from "react";
import { MapPin } from "lucide-react";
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
  return (
    <article
      className={`sheet flex flex-col p-6 pt-8 ${animate ? "settle" : ""}`}
      style={
        {
          "--tilt": tiltDeg[tilt],
          "--delay": `${delay}ms`,
          transform: `rotate(${tiltDeg[tilt]})`,
        } as CSSProperties
      }
    >
      <span className="pin" aria-hidden="true" />
      <div className="flex items-start justify-between gap-3">
        <p className="text-[11px] font-bold tracking-[0.14em] text-ink/70 uppercase">
          {companyNameOf(job)}
        </p>
        {job.is_external && <span className="stamp stamp-ink">External</span>}
      </div>

      <h3 className="notice-title mt-2 text-[1.65rem] sm:text-[1.8rem]">
        <Link
          href={`/jobs/${job.id}`}
          className="underline-offset-4 hover:underline hover:decoration-stamp hover:decoration-[3px]"
        >
          {job.title}
        </Link>
      </h3>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink/75">
        <span className="inline-flex items-center gap-1">
          <MapPin className="size-3.5" aria-hidden="true" />
          {job.location}
        </span>
        <span className="font-bold text-ink">
          {formatSalary(job.salary, job.type)}
        </span>
      </div>

      <div className="mt-auto flex items-center justify-between gap-3 pt-5">
        <span className="stamp">{job.type}</span>
        <span className="text-xs text-ink/70">
          Posted {formatDate(job.created_at)}
        </span>
      </div>
    </article>
  );
}
