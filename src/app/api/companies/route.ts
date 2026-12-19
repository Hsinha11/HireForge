import { NextRequest, NextResponse } from "next/server";
import { requireUserId } from "@/lib/auth";
import { getSupabase } from "@/lib/supabase";
import { cleanText, isHttpUrl, slugify } from "@/lib/validation";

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

  const name = cleanText(body.name, 100);
  const slug = slugify(cleanText(body.slug, 60) || name);
  const website = cleanText(body.website, 200);
  const location = cleanText(body.location, 100);
  const employees = cleanText(body.employees, 50);
  const description = cleanText(body.description, 2000);
  const tags = Array.isArray(body.tags)
    ? body.tags
        .map((tag) => cleanText(tag, 30))
        .filter(Boolean)
        .slice(0, 10)
    : [];

  if (!name || !slug || !website || !location || !employees || !description) {
    return NextResponse.json({ error: "All required fields must be provided" }, { status: 400 });
  }
  if (!/^[a-z0-9-]+$/.test(slug)) {
    return NextResponse.json(
      { error: "Slug must contain only lowercase letters, numbers, and hyphens" },
      { status: 400 }
    );
  }
  if (!isHttpUrl(website)) {
    return NextResponse.json({ error: "Website must be a valid http(s) URL" }, { status: 400 });
  }

  const supabase = getSupabase();

  const { data: owned, error: ownedError } = await supabase
    .from("companies")
    .select("id")
    .eq("owner_id", userId)
    .maybeSingle();
  if (ownedError) {
    console.error("Error checking existing company:", ownedError);
    return NextResponse.json({ error: "Failed to create company" }, { status: 500 });
  }
  if (owned) {
    return NextResponse.json({ error: "You already have a company profile" }, { status: 409 });
  }

  const { data: slugTaken, error: slugError } = await supabase
    .from("companies")
    .select("id")
    .eq("slug", slug)
    .maybeSingle();
  if (slugError) {
    console.error("Error checking slug:", slugError);
    return NextResponse.json({ error: "Failed to create company" }, { status: 500 });
  }
  if (slugTaken) {
    return NextResponse.json({ error: "That company URL is already taken" }, { status: 409 });
  }

  const { data, error } = await supabase
    .from("companies")
    .insert({
      name,
      slug,
      website,
      location,
      employees,
      tags,
      description,
      owner_id: userId,
    })
    .select()
    .single();

  if (error) {
    console.error("Error creating company:", error);
    return NextResponse.json({ error: "Failed to create company" }, { status: 500 });
  }

  return NextResponse.json(data, { status: 201 });
}
