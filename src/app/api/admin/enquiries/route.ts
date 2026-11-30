import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import { selectAdminEnquiries } from "@/lib/enquiries-admin";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const { enquiries, error } = await selectAdminEnquiries(session.client);
  if (error) {
    return NextResponse.json({ error: "Failed to load enquiries." }, { status: 500 });
  }

  return NextResponse.json({ enquiries }, { status: 200 });
}
