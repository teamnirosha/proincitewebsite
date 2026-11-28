import { NextResponse } from "next/server";
import { validateEnquiry, type EnquiryInput } from "@/lib/enquiry";
import { getSupabaseClient } from "@/lib/supabase";

export async function POST(request: Request) {
  let body: Partial<EnquiryInput>;
  try {
    body = (await request.json()) as Partial<EnquiryInput>;
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const input: EnquiryInput = {
    name: typeof body.name === "string" ? body.name : "",
    email: typeof body.email === "string" ? body.email : "",
    organization: typeof body.organization === "string" ? body.organization : "",
    role: typeof body.role === "string" ? body.role : "",
    country: typeof body.country === "string" ? body.country : "",
    interests: Array.isArray(body.interests) ? body.interests.filter((x): x is string => typeof x === "string") : [],
    timeline: typeof body.timeline === "string" ? body.timeline : "",
    message: typeof body.message === "string" ? body.message : "",
    consent: body.consent === true,
    website: typeof body.website === "string" ? body.website : "",
  };

  const errors = validateEnquiry(input);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ error: "Validation failed.", errors }, { status: 400 });
  }

  const supabase = getSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      { error: "Enquiry service is not configured yet." },
      { status: 503 },
    );
  }

  const { error } = await supabase.from("enquiries").insert({
    name: input.name.trim(),
    email: input.email.trim(),
    organization: input.organization.trim(),
    role: input.role.trim() || null,
    country: input.country,
    interests: input.interests,
    timeline: input.timeline || null,
    message: input.message.trim(),
    consent: input.consent,
  });

  if (error) {
    return NextResponse.json(
      { error: "Could not save your enquiry right now. Please try again later." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
