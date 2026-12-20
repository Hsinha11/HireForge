import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, MapPin } from "lucide-react";
import { companyNameOf, formatDate, formatSalary, type Job } from "@/lib/types";

type Props = {
  job: Job;
  tilt?: "left" | "right" | "none";
  delay?: number;
  animate?: boolean;
  highlight?: string;
};

const tiltDeg = { left: "-0.9deg", right: "0.8deg", none: "0deg" };

// Roughly one in five notices is taped up instead of pinned — stable per job id.
function isTaped(id: string): boolean {
  let sum = 0;
  for (const char of id) sum += char.charCodeAt(0);
  return sum % 5 === 0;
}

function Highlighted({ text, query }: { text: string; query?: string }): ReactNode {
  const needle = query?.trim().toLowerCase();
  if (!needle) return text;

  const lower = text.toLowerCase();
  const parts: ReactNode[] = [];
  let start = 0;
  let index = lower.indexOf(needle, start);
  if (index === -1) return text;
  let key = 0;

  while (index !== -1) {
    if (index > start) parts.push(text.slice(start, index));
    parts.push(
      <mark key={key++} className="marker">
        {text.slice(index, index + needle.length)}
      </mark>
    );
    start = index + needle.length;
    index = lower.indexOf(needle, start);
  }
  if (start < text.length) parts.push(text.slice(start));
  return parts;
}

export default function JobNotice({
  job,
  tilt = "none",
  delay = 0,
  animate = false,
  highlight,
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
      {isTaped(job.id) ? (
        <span className="tape" aria-hidden="true" />
      ) : (
        <span className="pin" aria-hidden="true" />
      )}
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <p className="truncate text-xs font-bold tracking-[0.12em] text-ink/70 uppercase">
            <Highlighted text={companyNameOf(job)} query={highlight} />
          </p>
          {isNew && (
            <span className="shrink-0 -rotate-2 bg-mark px-1.5 py-0.5 text-[10px] font-bold tracking-[0.1em] text-ink uppercase">
              Fresh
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
          <Highlighted text={job.title} query={highlight} />
        </Link>
      </h3>

      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink/75">
        <span className="inline-flex items-center gap-1">
          <MapPin className="size-3.5" aria-hidden="true" />
          <Highlighted text={job.location} query={highlight} />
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
