import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/auth";
import { getSupabase } from "@/lib/supabase";

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const { id } = await params;

  const { data, error } = await getSupabase()
    .from("jobs")
    .delete()
    .eq("id", id)
    .eq("posted_by", "admin")
    .select("id");

  if (error) {
    console.error("Error deleting admin job:", error);
    return NextResponse.json({ error: "Failed to delete job" }, { status: 500 });
  }
  if (!data || data.length === 0) {
    return NextResponse.json({ error: "Admin job not found" }, { status: 404 });
  }

  return NextResponse.json({ message: "Job deleted successfully" });
}
