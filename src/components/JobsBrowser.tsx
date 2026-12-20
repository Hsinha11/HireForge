"use client";

import { useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";
import JobNotice from "@/components/JobNotice";
import SearchSlip from "@/components/SearchSlip";
import type { LocationSuggestion } from "@/lib/job-stats";
import { companyNameOf, type Job } from "@/lib/types";

type Filters = { q: string; location: string; type: string };
type Props = {
  jobs: Job[];
  initialFilters: Filters;
  suggestions: LocationSuggestion[];
};

const chipClass =
  "inline-flex cursor-pointer items-center gap-1.5 border border-ink/25 bg-paper px-2.5 py-1.5 text-[11px] font-bold tracking-[0.1em] text-ink uppercase hover:bg-paper-light";

export default function JobsBrowser({ jobs, initialFilters, suggestions }: Props) {
  const [q, setQ] = useState(initialFilters.q);
  const [location, setLocation] = useState(initialFilters.location);
  const [type, setType] = useState(initialFilters.type);

  useEffect(() => {
    const params = new URLSearchParams();
    const trimmedQ = q.trim();
    const trimmedLocation = location.trim();
    if (trimmedQ) params.set("q", trimmedQ);
    if (trimmedLocation) params.set("location", trimmedLocation);
    if (type) params.set("type", type);
    const query = params.toString();
    window.history.replaceState(null, "", query ? `/jobs?${query}` : "/jobs");
  }, [q, location, type]);

  const needle = q.trim().toLowerCase();
  const place = location.trim().toLowerCase();

  const filtered = useMemo(
    () =>
      jobs.filter((job) => {
        const matchesText =
          !needle ||
          job.title.toLowerCase().includes(needle) ||
          companyNameOf(job).toLowerCase().includes(needle) ||
          job.location.toLowerCase().includes(needle);
        const matchesLocation = !place || job.location.toLowerCase().includes(place);
        const matchesType = !type || job.type.toLowerCase() === type.toLowerCase();
        return matchesText && matchesLocation && matchesType;
      }),
    [jobs, needle, place, type]
  );

  const hasFilters = Boolean(q.trim() || location.trim() || type);

  function clearAll() {
    setQ("");
    setLocation("");
    setType("");
  }

  return (
    <>
      <section className="sheet pt-10 p-6 sm:p-8">
        <span className="pin" aria-hidden="true" />
        <h1 className="notice-title text-4xl sm:text-5xl">
          All pinned notices
        </h1>
        <p className="mt-2 max-w-[54ch] text-[15px] leading-relaxed text-ink/75">
          Internships, first jobs and early-career roles. Filter by role,
          company, location or role type — results update as you type.
        </p>
        <SearchSlip
          q={q}
          location={location}
          type={type}
          suggestions={suggestions}
          onQueryChange={setQ}
          onLocationChange={setLocation}
          onTypeChange={setType}
        />
      </section>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <p className="text-sm font-semibold text-paper">
            {filtered.length} {filtered.length === 1 ? "notice" : "notices"} on
            the board
          </p>
          {q.trim() && (
            <button
              type="button"
              onClick={() => setQ("")}
              aria-label={`Remove search filter ${q.trim()}`}
              className={chipClass}
            >
              Search: {q.trim()}
              <X className="size-3.5" aria-hidden="true" />
            </button>
          )}
          {location.trim() && (
            <button
              type="button"
              onClick={() => setLocation("")}
              aria-label={`Remove location filter ${location.trim()}`}
              className={chipClass}
            >
              Location: {location.trim()}
              <X className="size-3.5" aria-hidden="true" />
            </button>
          )}
          {type && (
            <button
              type="button"
              onClick={() => setType("")}
              aria-label={`Remove role type filter ${type}`}
              className={chipClass}
            >
              Type: {type}
              <X className="size-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
        {hasFilters && (
          <button
            type="button"
            onClick={clearAll}
            className="board-link cursor-pointer text-sm font-semibold"
          >
            Clear all filters
          </button>
        )}
      </div>

      {filtered.length > 0 ? (
        <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((job, index) => (
            <JobNotice
              key={job.id}
              job={job}
              highlight={q}
              tilt={
                index % 3 === 1 ? "left" : index % 3 === 2 ? "right" : "none"
              }
            />
          ))}
        </div>
      ) : (
        <div className="sheet mt-5 max-w-xl p-6 pt-8">
          <span className="pin" aria-hidden="true" />
          <p className="font-display text-2xl uppercase">
            No notices match that search.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ink/70">
            Try a shorter role name, another location, or clear the filters.
          </p>
          <button type="button" onClick={clearAll} className="btn-ink mt-4">
            Show every notice
          </button>
        </div>
      )}
    </>
  );
}
