import { NextRequest, NextResponse } from "next/server";
import { requireUserId } from "@/lib/auth";
import { getSupabase } from "@/lib/supabase";
import { cleanText, normalizeJobType, parseSalary } from "@/lib/validation";

export async function POST(request: NextRequest) {
  const userId = await requireUserId();
  if (!userId) {
    return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const title = cleanText(body.title, 120);
  const type = normalizeJobType(body.type);
  const location = cleanText(body.location, 100);
  const description = cleanText(body.description, 5000);
  const salary = parseSalary(body.salary);

  if (!title || !type || !location || !description || salary === null) {
    return NextResponse.json(
      { error: "Title, valid type, location, salary (integer) and description are required" },
      { status: 400 }
    );
  }

  const supabase = getSupabase();

  const { data: company, error: companyError } = await supabase
    .from("companies")
    .select("id, name")
    .eq("owner_id", userId)
    .maybeSingle();

  if (companyError) {
    console.error("Error loading company:", companyError);
    return NextResponse.json({ error: "Failed to post job" }, { status: 500 });
  }
  if (!company) {
    return NextResponse.json(
      { error: "Create a company profile before posting a job" },
      { status: 403 }
    );
  }

  const { data, error } = await supabase
    .from("jobs")
    .insert({
      title,
      type,
      location,
      description,
      salary,
      company_id: company.id,
      company_name: company.name,
      is_external: false,
      posted_by: "company",
    })
    .select()
    .single();

  if (error) {
    console.error("Error creating job:", error);
    return NextResponse.json({ error: "Failed to post job" }, { status: 500 });
  }

  return NextResponse.json(data, { status: 201 });
}
