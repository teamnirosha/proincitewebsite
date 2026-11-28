import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { data, error } = await session.client
    .from("enquiries")
    .select("id, name, email, organization, role, country, interests, timeline, message, status, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: "Failed to load enquiries." }, { status: 500 });
  }

  return NextResponse.json({ enquiries: data ?? [] }, { status: 200 });
}
