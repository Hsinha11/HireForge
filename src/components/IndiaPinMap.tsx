import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  INDIA_CITY_PINS,
  INDIA_MAP_HEIGHT,
  INDIA_MAP_PATH,
  INDIA_MAP_WIDTH,
} from "@/lib/india-map";
import type { Job } from "@/lib/types";

type CityCount = { name: string; x: number; y: number; count: number };

function countByCity(jobs: Job[]): { cities: CityCount[]; remote: number } {
  const counts = new Map<string, number>();
  let remote = 0;

  for (const job of jobs) {
    const location = job.location.toLowerCase();
    const match = INDIA_CITY_PINS.find((city) =>
      city.aliases.some((alias) => location.includes(alias))
    );
    if (match) {
      counts.set(match.name, (counts.get(match.name) ?? 0) + 1);
    } else if (location.includes("remote")) {
      remote += 1;
    }
  }

  return {
    cities: INDIA_CITY_PINS.filter((city) => counts.has(city.name)).map(
      (city) => ({ ...city, count: counts.get(city.name) ?? 0 })
    ),
    remote,
  };
}

export default function IndiaPinMap({ jobs }: { jobs: Job[] }) {
  const { cities, remote } = countByCity(jobs);

  return (
    <section
      className="sheet mt-12 grid gap-8 p-6 pt-10 sm:p-8 md:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)]"
      aria-labelledby="city-map-heading"
    >
      <span className="pin" aria-hidden="true" />
      <div>
        <h2
          id="city-map-heading"
          className="notice-title text-3xl sm:text-4xl"
        >
          Where the notices are
        </h2>
        <p className="mt-2 max-w-[52ch] text-[15px] leading-relaxed text-ink/75">
          Every open notice, pinned by city. Open a pin to filter the board by
          that city.
        </p>

        <div className="relative mx-auto mt-5 w-full max-w-[400px]">
          <svg
            viewBox={`0 0 ${INDIA_MAP_WIDTH} ${INDIA_MAP_HEIGHT}`}
            className="h-auto w-full"
            role="img"
            aria-label="Map of India with pins for cities that have open jobs"
          >
            <path
              d={INDIA_MAP_PATH}
              fill="#1e3a2f"
              stroke="#17150f"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>

          {cities.map((city) => (
            <Link
              key={city.name}
              href={`/jobs?location=${encodeURIComponent(city.name)}`}
              aria-label={`${city.name}: ${city.count} open ${city.count === 1 ? "job" : "jobs"}`}
              className="group absolute flex size-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-stamp font-sans text-[11px] font-bold text-paper ring-2 ring-paper transition-transform hover:scale-110 hover:bg-[#a3291d] focus-visible:outline-ink"
              style={{
                left: `${(city.x / INDIA_MAP_WIDTH) * 100}%`,
                top: `${(city.y / INDIA_MAP_HEIGHT) * 100}%`,
              }}
            >
              {city.count}
              <span className="pointer-events-none absolute top-full left-1/2 z-10 mt-1.5 hidden -translate-x-1/2 border border-ink/25 bg-paper-light px-2 py-1 text-[10px] font-bold tracking-[0.1em] whitespace-nowrap text-ink uppercase shadow-sheet group-hover:block group-focus-visible:block">
                {city.name}
              </span>
            </Link>
          ))}
        </div>
      </div>

      <div className="flex flex-col border-t-2 border-dashed border-ink/25 pt-6 md:border-t-0 md:border-l-2 md:pt-0 md:pl-8">
        <h3 className="font-display text-2xl tracking-wide uppercase">
          Pinned in
        </h3>
        {cities.length > 0 || remote > 0 ? (
          <ul className="mt-3 divide-y-2 divide-dashed divide-ink/20">
            {cities.map((city) => (
              <li key={city.name}>
                <Link
                  href={`/jobs?location=${encodeURIComponent(city.name)}`}
                  className="group flex items-center justify-between gap-3 py-3"
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className="size-2.5 shrink-0 rounded-full bg-stamp"
                      aria-hidden="true"
                    />
                    <span className="font-semibold">{city.name}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.1em] uppercase">
                    {city.count} {city.count === 1 ? "job" : "jobs"}
                    <ArrowRight
                      className="size-3.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </li>
            ))}
            {remote > 0 && (
              <li>
                <Link
                  href="/jobs?location=remote"
                  className="group flex items-center justify-between gap-3 py-3"
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className="size-2.5 shrink-0 rounded-full bg-board"
                      aria-hidden="true"
                    />
                    <span className="font-semibold">Remote (India)</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.1em] uppercase">
                    {remote} {remote === 1 ? "job" : "jobs"}
                    <ArrowRight
                      className="size-3.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </li>
            )}
          </ul>
        ) : (
          <p className="mt-3 text-sm leading-relaxed text-ink/70">
            No city pins yet. Once companies post jobs, their cities show up
            here.
          </p>
        )}
        <p className="mt-auto pt-5 text-xs text-ink/70">
          {jobs.length} open {jobs.length === 1 ? "notice" : "notices"} across
          the board
        </p>
      </div>
    </section>
  );
}
