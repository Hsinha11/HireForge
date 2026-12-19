import { NextRequest, NextResponse } from "next/server";
import { getCurrentUserProfile } from "@/lib/auth";
import { getSupabase } from "@/lib/supabase";
import { cleanText, isEmail } from "@/lib/validation";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const profile = await getCurrentUserProfile();
  if (!profile) {
    return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  }

  const { id } = await params;

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const message = cleanText(body.message, 2000);
  const name = cleanText(body.name, 100) || profile.name;
  const email = (cleanText(body.email, 200) || profile.email).toLowerCase();

  if (!message) {
    return NextResponse.json({ error: "A short note to the company is required" }, { status: 400 });
  }
  if (!name || !isEmail(email)) {
    return NextResponse.json({ error: "A valid name and email are required" }, { status: 400 });
  }

  const supabase = getSupabase();

  const { data: job, error: jobError } = await supabase
    .from("jobs")
    .select("id, is_external, posted_by")
    .eq("id", id)
    .maybeSingle();

  if (jobError || !job) {
    return NextResponse.json({ error: "Job not found" }, { status: 404 });
  }
  if (job.is_external || job.posted_by === "admin") {
    return NextResponse.json(
      { error: "This is an external listing. Apply on the company's site." },
      { status: 400 }
    );
  }

  const { data: existing } = await supabase
    .from("applications")
    .select("id")
    .eq("job_id", id)
    .eq("applicant_id", profile.userId)
    .maybeSingle();

  if (existing) {
    return NextResponse.json({ error: "You have already applied to this job" }, { status: 409 });
  }

  const { data, error } = await supabase
    .from("applications")
    .insert({
      job_id: id,
      applicant_id: profile.userId,
      name,
      email,
      message,
    })
    .select("id, created_at")
    .single();

  if (error) {
    if (error.code === "23505") {
      return NextResponse.json({ error: "You have already applied to this job" }, { status: 409 });
    }
    console.error("Error creating application:", error);
    return NextResponse.json({ error: "Failed to submit application" }, { status: 500 });
  }

  return NextResponse.json(data, { status: 201 });
}
