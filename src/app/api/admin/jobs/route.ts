import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { isAdmin } from "@/lib/auth";
import { getSupabase } from "@/lib/supabase";
import { cleanText, isHttpUrl, normalizeJobType, parseSalary } from "@/lib/validation";

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { data: jobs, error } = await getSupabase()
    .from("jobs")
    .select("*")
    .eq("posted_by", "admin")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching admin jobs:", error);
    return NextResponse.json({ error: "Failed to fetch jobs" }, { status: 500 });
  }

  return NextResponse.json(jobs ?? []);
}

export async function POST(request: NextRequest) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const title = cleanText(body.title, 120);
  const companyName = cleanText(body.company, 120);
  const location = cleanText(body.location, 100);
  const type = normalizeJobType(body.type);
  const salary = parseSalary(body.salary);
  const description = cleanText(body.description, 5000);
  const externalUrl = cleanText(body.externalUrl, 500);

  if (
    !title ||
    !companyName ||
    !location ||
    !type ||
    salary === null ||
    !description ||
    !isHttpUrl(externalUrl)
  ) {
    return NextResponse.json(
      { error: "All fields are required and External URL must be a valid http(s) URL" },
      { status: 400 }
    );
  }

  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data: job, error } = await getSupabase()
    .from("jobs")
    .insert({
      title,
      company_name: companyName,
      location,
      type,
      salary,
      description,
      external_url: externalUrl,
      is_external: true,
      posted_by: "admin",
      admin_id: userId,
    })
    .select()
    .single();

  if (error) {
    console.error("Error creating admin job:", error);
    return NextResponse.json({ error: "Failed to create job" }, { status: 500 });
  }

  return NextResponse.json(job, { status: 201 });
}
