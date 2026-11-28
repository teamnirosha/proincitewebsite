import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";

const ALLOWED_STATUSES = ["new", "reviewed", "archived"] as const;

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { id } = await params;
  let body: { status?: unknown };
  try {
    body = (await request.json()) as { status?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  if (typeof body.status !== "string" || !(ALLOWED_STATUSES as readonly string[]).includes(body.status)) {
    return NextResponse.json({ error: "Invalid status." }, { status: 400 });
  }

  const { data, error } = await session.client
    .from("enquiries")
    .update({ status: body.status })
    .eq("id", id)
    .select("id, status")
    .single();

  if (error) {
    return NextResponse.json({ error: "Failed to update enquiry." }, { status: 500 });
  }

  return NextResponse.json({ enquiry: data }, { status: 200 });
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { id } = await params;
  const { data, error } = await session.client.from("enquiries").delete().eq("id", id).select("id");

  if (error) {
    return NextResponse.json({ error: "Failed to delete enquiry." }, { status: 500 });
  }
  // RLS turns a disallowed delete into "0 rows" rather than an error.
  if (!data || data.length === 0) {
    return NextResponse.json(
      { error: "Enquiry not deleted. Run supabase/migrations/0005_admin_policies.sql to enable deletes." },
      { status: 403 },
    );
  }

  return NextResponse.json({ ok: true }, { status: 200 });
}
