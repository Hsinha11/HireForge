import { JOB_TYPES } from "./types";

export function cleanText(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

export function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function normalizeJobType(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const match = JOB_TYPES.find(
    (type) => type.toLowerCase() === value.trim().toLowerCase()
  );
  return match ?? null;
}

export function parseSalary(value: unknown): number | null {
  const salary = typeof value === "number" ? value : Number(value);
  if (!Number.isInteger(salary) || salary < 0 || salary > 1_000_000_000) {
    return null;
  }
  return salary;
}

export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function isUuid(value: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
}
