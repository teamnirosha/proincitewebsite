import { NextResponse } from "next/server";
import {
  MAX_BODY_BYTES,
  enquiryFromBody,
  enquiryRow,
  normalizeSourcePage,
  normalizeSubmissionId,
  validateEnquiry,
} from "@/lib/enquiry";
import { clientKey, enquiryLimiter, enquiryRequestLimiter } from "@/lib/rate-limit";
import { getSupabaseIntakeClient } from "@/lib/supabase";

const json = (body: unknown, status: number, headers?: HeadersInit) => NextResponse.json(body, { status, headers });

/** Columns added by migration 0008; omitted on retry if that migration is not applied yet. */
const META_COLUMNS = /source_page|submission_id/i;
const isMissingMetaColumn = (e: { code?: string; message?: string } | null) =>
  !!e && (e.code === "PGRST204" || e.code === "42703") && META_COLUMNS.test(e.message ?? "");

/** Same-site path from the Referer header, used when the client did not send one. */
function refererPath(request: Request): string | null {
  const ref = request.headers.get("referer");
  if (!ref) return null;
  try {
    const u = new URL(ref);
    return u.host === new URL(request.url).host ? normalizeSourcePage(u.pathname) : null;
  } catch {
    return null;
  }
}

/**
 * Public enquiry intake. Responds 201 only after Supabase confirms the insert,
 * so the form never shows success for an unsaved enquiry. Retries of the same
 * submission (same submission_id) are recognized and not stored twice.
 */
export async function POST(request: Request) {
  try {
    return await handle(request);
  } catch (err) {
    // Never answer with an HTML error page: the form needs JSON to show a retryable message.
    console.error("[enquiry] unexpected error", err);
    return json({ error: SAVE_FAILED }, 500);
  }
}

const SAVE_FAILED = "We could not save your enquiry. Please try again, or call or message us on WhatsApp.";
const tooMany = (retryAfterSec: number) =>
  json({ error: "Too many enquiries from this connection. Please wait a few minutes and try again." }, 429, {
    "Retry-After": String(retryAfterSec),
  });

async function handle(request: Request) {
  const key = clientKey(request.headers);
  // Loose cap on every request (valid or not) against scripted flooding.
  const flood = enquiryRequestLimiter.check(key);
  if (!flood.allowed) return tooMany(flood.retryAfterSec);

  const raw = await request.text().catch(() => "");
  if (new TextEncoder().encode(raw).length > MAX_BODY_BYTES) {
    return json({ error: "This enquiry is too long to send." }, 413);
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("not an object");
    body = parsed as Record<string, unknown>;
  } catch {
    return json({ error: "Invalid request payload." }, 400);
  }

  const input = enquiryFromBody(body);
  const errors = validateEnquiry(input);
  if (Object.keys(errors).length > 0) {
    // The honeypot error is generic on purpose: it tells a bot nothing useful.
    if (errors.website) return json({ error: "We could not accept this submission." }, 400);
    return json({ error: "Please correct the highlighted fields.", errors }, 400);
  }

  // Tight cap on saved enquiries. Checked here but counted only after a confirmed save,
  // so validation errors and server failures never lock a visitor out of retrying.
  const saves = enquiryLimiter.peek(key);
  if (!saves.allowed) return tooMany(saves.retryAfterSec);

  const intake = getSupabaseIntakeClient();
  if (!intake) {
    return json({ error: "Enquiries cannot be received right now. Please call or message us on WhatsApp instead." }, 503);
  }

  const row: Record<string, unknown> = enquiryRow(input, {
    sourcePage: normalizeSourcePage(body.source_page) ?? refererPath(request),
    submissionId: normalizeSubmissionId(body.submission_id),
  });

  // Minimal return: the anonymous role may insert but never read enquiries.
  let { error } = await intake.client.from("enquiries").insert(row);
  if (isMissingMetaColumn(error)) {
    delete row.source_page;
    delete row.submission_id;
    ({ error } = await intake.client.from("enquiries").insert(row));
  }

  if (error?.code === "23505") {
    // Unique submission_id: this exact submission was already stored by an earlier attempt.
    return json({ ok: true, duplicate: true }, 200);
  }
  if (error) {
    // Code and message only; never the submitted personal data.
    console.error("[enquiry] insert failed", { code: error.code, message: error.message });
    return json({ error: SAVE_FAILED }, 500);
  }

  enquiryLimiter.record(key);
  return json({ ok: true }, 201);
}
