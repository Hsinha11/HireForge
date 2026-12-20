import { INDIA_CITY_PINS } from "./india-map";
import { companyNameOf, type Job } from "./types";

export type CityCount = { name: string; x: number; y: number; count: number };

export function countJobsByCity(jobs: Job[]): {
  cities: CityCount[];
  remote: number;
} {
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

export function boardStats(jobs: Job[]) {
  const { cities, remote } = countJobsByCity(jobs);
  const companies = new Set(jobs.map((job) => companyNameOf(job)));
  return {
    jobs: jobs.length,
    companies: companies.size,
    cities: cities.length + (remote > 0 ? 1 : 0),
  };
}

export type LocationSuggestion = { label: string; aliases: string[] };

// Base city names from the pin map plus remote, used for the location
// autocomplete. Aliases (e.g. "bangalore", "gurgaon") also match while typing.
export const LOCATION_SUGGESTIONS: LocationSuggestion[] = [
  ...INDIA_CITY_PINS.map((city) => ({
    label: city.name,
    aliases: Array.from(new Set([city.name.toLowerCase(), ...city.aliases])),
  })),
  {
    label: "Remote (India)",
    aliases: ["remote", "remote (india)", "work from home", "wfh"],
  },
].sort((a, b) => a.label.localeCompare(b.label));
