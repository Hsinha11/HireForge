import { getSupabase } from "./supabase";
import type { Application, Company, Job } from "./types";
import { isUuid } from "./validation";

export type CompanyWithJobs = Company & { jobs: Job[] };

export async function listJobs(): Promise<Job[]> {
  const { data, error } = await getSupabase()
    .from("jobs")
    .select("*, companies(name, slug)")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data ?? []) as unknown as Job[];
}

export async function getJobById(id: string): Promise<Job | null> {
  if (!isUuid(id)) return null;
  const { data, error } = await getSupabase()
    .from("jobs")
    .select("*, companies(name, slug)")
    .eq("id", id)
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;
  return data as unknown as Job;
}

export async function listCompanies(): Promise<Company[]> {
  const { data, error } = await getSupabase()
    .from("companies")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data ?? []) as unknown as Company[];
}

export async function getCompanyBySlug(slug: string): Promise<CompanyWithJobs | null> {
  const { data, error } = await getSupabase()
    .from("companies")
    .select("*, jobs(*)")
    .eq("slug", slug)
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;
  const company = data as unknown as CompanyWithJobs;
  company.jobs = [...(company.jobs ?? [])].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
  return company;
}

export async function getOwnedCompany(userId: string): Promise<CompanyWithJobs | null> {
  const { data, error } = await getSupabase()
    .from("companies")
    .select("*, jobs(*)")
    .eq("owner_id", userId)
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;
  const company = data as unknown as CompanyWithJobs;
  company.jobs = [...(company.jobs ?? [])].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
  return company;
}

export async function listApplicationsForUser(userId: string): Promise<Application[]> {
  const { data, error } = await getSupabase()
    .from("applications")
    .select(
      "id, job_id, applicant_id, name, email, message, created_at, jobs(title, company_name, companies(name))"
    )
    .eq("applicant_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data ?? []) as unknown as Application[];
}

export async function listApplicationsForCompany(
  companyId: string
): Promise<Application[]> {
  const { data, error } = await getSupabase()
    .from("applications")
    .select("id, job_id, applicant_id, name, email, message, created_at, jobs!inner(title, company_id)")
    .eq("jobs.company_id", companyId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data ?? []) as unknown as Application[];
}

export async function listAdminJobs(): Promise<Job[]> {
  const { data, error } = await getSupabase()
    .from("jobs")
    .select("*")
    .eq("posted_by", "admin")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data ?? []) as unknown as Job[];
}
