export const JOB_TYPES = [
  "Full-time",
  "Part-time",
  "Contract",
  "Internship",
  "Freelance",
] as const;

export type JobType = (typeof JOB_TYPES)[number];

export interface Company {
  id: string;
  name: string;
  slug: string;
  website: string;
  location: string;
  employees: string;
  tags: string[];
  description: string;
  owner_id: string;
  created_at: string;
}

export interface Job {
  id: string;
  title: string;
  type: string;
  location: string;
  description: string;
  salary: number;
  company_id: string | null;
  company_name: string | null;
  is_external: boolean;
  external_url: string | null;
  posted_by: "company" | "admin";
  created_at: string;
  companies?: { name: string; slug: string } | null;
}

export interface Application {
  id: string;
  job_id: string;
  applicant_id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
  jobs?: {
    title: string;
    company_name: string | null;
    companies?: { name: string } | null;
  } | null;
}

export function companyNameOf(job: {
  company_name?: string | null;
  companies?: { name: string } | null;
}): string {
  return job.companies?.name ?? job.company_name ?? "Unknown company";
}

export function formatSalary(salary: number, type?: string): string {
  const amount = `₹${new Intl.NumberFormat("en-IN").format(salary)}`;
  if (!type) return amount;
  return `${amount}${type.toLowerCase() === "internship" ? "/mo" : "/yr"}`;
}

export function formatDate(value: string): string {
  return new Date(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
