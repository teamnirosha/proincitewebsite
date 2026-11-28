import { NextResponse } from "next/server";
import { ADMIN_COOKIE_NAME, isAdminEmail } from "@/lib/admin-auth";
import { getSupabaseClient } from "@/lib/supabase";

export async function POST(request: Request) {
  let body: { email?: unknown; password?: unknown };
  try {
    body = (await request.json()) as { email?: unknown; password?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (!email || !password) {
    return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Supabase is not configured." }, { status: 503 });
  }

  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  // One generic message for every failure, so the endpoint does not reveal
  // whether an address exists or is merely not an admin.
  if (error || !data.session?.access_token || !isAdminEmail(data.user?.email)) {
    if (data.session) await supabase.auth.signOut().catch(() => undefined);
    return NextResponse.json({ error: "Invalid admin credentials." }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true, email: data.user.email }, { status: 200 });
  response.cookies.set(ADMIN_COOKIE_NAME, data.session.access_token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
  return response;
}
