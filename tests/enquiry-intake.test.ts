import { readFileSync } from "node:fs";
import { join } from "node:path";
import { beforeEach, describe, expect, it, vi } from "vitest";

/**
 * Intake and admin-authorization tests with a fake Supabase client: no network,
 * no credentials and no rows written anywhere.
 */
type DbError = { code?: string; message?: string } | null;
const inserts: Record<string, unknown>[] = [];
let insertErrors: DbError[] = [];
let configured = true;
let throwOnClient = false;

vi.mock("@/lib/supabase", () => ({
  getSupabaseIntakeClient: () => {
    if (throwOnClient) throw new TypeError("getSupabaseIntakeClient is not a function");
    return configured
      ? {
          privileged: false,
          client: {
            from: () => ({
              insert: (row: Record<string, unknown>) => {
                inserts.push({ ...row });
                return Promise.resolve({ error: insertErrors.shift() ?? null });
              },
            }),
          },
        }
      : null;
  },
  getSupabaseClient: () => null,
  getSupabaseAuthedClient: () => null,
}));

let session: unknown = null;
vi.mock("@/lib/admin-auth", () => ({ getAdminSession: async () => session }));

const VALID = {
  name: "Asha Rao",
  email: "Asha@Example.com",
  organization: "Example Ltd",
  role: "",
  country: "India",
  interests: ["Audits & assessments"],
  timeline: "",
  message: "We need to prepare for an ISO/IEC 27001 surveillance audit.",
  consent: true,
  website: "",
  submission_id: "3f2b8c1e-9a4d-4c3b-8e2f-1a2b3c4d5e6f",
  source_page: "/contact?utm=x#form",
};

let ip = 0;
function post(body: unknown, headers: Record<string, string> = {}) {
  return new Request("http://localhost/api/enquiry", {
    method: "POST",
    headers: { "content-type": "application/json", "x-forwarded-for": `10.0.0.${++ip}`, ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

beforeEach(async () => {
  inserts.length = 0;
  insertErrors = [];
  configured = true;
  throwOnClient = false;
  session = null;
  const limits = await import("@/lib/rate-limit");
  limits.enquiryLimiter.reset();
  limits.enquiryRequestLimiter.reset();
});

describe("POST /api/enquiry", () => {
  it("stores only the submitted fields plus metadata, and confirms with 201", async () => {
    const { POST } = await import("@/app/api/enquiry/route");
    const res = await POST(post(VALID));
    expect(res.status).toBe(201);
    expect(await res.json()).toEqual({ ok: true });
    expect(inserts).toHaveLength(1);
    expect(inserts[0]).toEqual({
      name: "Asha Rao",
      email: "asha@example.com",
      organization: "Example Ltd",
      role: null,
      country: "India",
      interests: ["Audits & assessments"],
      timeline: null,
      message: VALID.message,
      consent: true,
      source_page: "/contact",
      submission_id: VALID.submission_id,
    });
    expect(JSON.stringify(inserts[0])).not.toContain("10.0.0.");
  });

  it("rejects invalid input on the server without writing", async () => {
    const { POST } = await import("@/app/api/enquiry/route");
    const res = await POST(post({ ...VALID, email: "nope", consent: false, interests: ["<script>"] }));
    expect(res.status).toBe(400);
    const data = await res.json();
    expect(Object.keys(data.errors)).toEqual(expect.arrayContaining(["email", "consent", "interests"]));
    expect(inserts).toHaveLength(0);
  });

  it("drops honeypot submissions without writing", async () => {
    const { POST } = await import("@/app/api/enquiry/route");
    const res = await POST(post({ ...VALID, website: "http://spam.test" }));
    expect(res.status).toBe(400);
    expect(inserts).toHaveLength(0);
  });

  it("reports a failed write instead of claiming success", async () => {
    const { POST } = await import("@/app/api/enquiry/route");
    insertErrors = [{ code: "42501", message: "permission denied" }];
    const res = await POST(post(VALID));
    expect(res.status).toBe(500);
    expect((await res.json()).ok).toBeUndefined();
  });

  it("treats a retried submission as already saved, not as a new lead", async () => {
    const { POST } = await import("@/app/api/enquiry/route");
    insertErrors = [{ code: "23505", message: "duplicate key value violates unique constraint" }];
    const res = await POST(post(VALID));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true, duplicate: true });
  });

  it("still saves the enquiry before migration 0008 adds the metadata columns", async () => {
    const { POST } = await import("@/app/api/enquiry/route");
    insertErrors = [{ code: "PGRST204", message: "Could not find the 'source_page' column of 'enquiries'" }];
    const res = await POST(post(VALID));
    expect(res.status).toBe(201);
    expect(inserts).toHaveLength(2);
    expect(inserts[1]).not.toHaveProperty("source_page");
    expect(inserts[1]).not.toHaveProperty("submission_id");
  });

  it("returns 503 when the database is not configured", async () => {
    const { POST } = await import("@/app/api/enquiry/route");
    configured = false;
    expect((await POST(post(VALID))).status).toBe(503);
  });

  it("rejects malformed and oversized payloads", async () => {
    const { POST } = await import("@/app/api/enquiry/route");
    expect((await POST(post("{not json"))).status).toBe(400);
    expect((await POST(post("[1,2]"))).status).toBe(400);
    expect((await POST(post({ ...VALID, message: "x".repeat(20_000) }))).status).toBe(413);
    expect(inserts).toHaveLength(0);
  });

  it("rate-limits bursts from one address", async () => {
    const { POST } = await import("@/app/api/enquiry/route");
    const from = { "x-forwarded-for": "203.0.113.9" };
    for (let i = 0; i < 5; i++) expect((await POST(post({ ...VALID, submission_id: undefined }, from))).status).toBe(201);
    const blocked = await POST(post(VALID, from));
    expect(blocked.status).toBe(429);
    expect(Number(blocked.headers.get("retry-after"))).toBeGreaterThan(0);
    expect(inserts).toHaveLength(5);
  });
});

describe("POST /api/enquiry failure handling", () => {
  it("answers an unexpected server error with JSON, not an HTML error page", async () => {
    const { POST } = await import("@/app/api/enquiry/route");
    throwOnClient = true;
    const res = await POST(post(VALID));
    expect(res.status).toBe(500);
    expect(res.headers.get("content-type")).toContain("application/json");
    expect((await res.json()).error).toMatch(/could not save/i);
  });

  it("does not count failed saves or validation errors against the visitor's limit", async () => {
    const { POST } = await import("@/app/api/enquiry/route");
    const from = { "x-forwarded-for": "198.51.100.7" };
    insertErrors = Array.from({ length: 6 }, () => ({ code: "42501", message: "denied" }));
    for (let i = 0; i < 6; i++) expect((await POST(post(VALID, from))).status).toBe(500);
    for (let i = 0; i < 3; i++) expect((await POST(post({ ...VALID, email: "bad" }, from))).status).toBe(400);
    // The database works again: the retry is accepted, not rejected with 429.
    expect((await POST(post(VALID, from))).status).toBe(201);
  });

  it("still caps scripted floods of invalid requests", async () => {
    const { POST } = await import("@/app/api/enquiry/route");
    const from = { "x-forwarded-for": "198.51.100.8" };
    for (let i = 0; i < 30; i++) await POST(post("{bad", from));
    expect((await POST(post(VALID, from))).status).toBe(429);
    expect(inserts).toHaveLength(0);
  });
});

describe("enquiry helpers", () => {
  it("keeps only same-site paths as the source page", async () => {
    const { normalizeSourcePage } = await import("@/lib/enquiry");
    expect(normalizeSourcePage("/contact")).toBe("/contact");
    expect(normalizeSourcePage("/blog/x?ref=1")).toBe("/blog/x");
    expect(normalizeSourcePage("https://evil.test/")).toBeNull();
    expect(normalizeSourcePage("//evil.test")).toBeNull();
    expect(normalizeSourcePage("/<script>")).toBeNull();
  });

  it("accepts only UUIDs as submission ids", async () => {
    const { normalizeSubmissionId } = await import("@/lib/enquiry");
    expect(normalizeSubmissionId(VALID.submission_id)).toBe(VALID.submission_id);
    expect(normalizeSubmissionId("1; drop table enquiries")).toBeNull();
  });

  it("strips control characters but keeps message line breaks", async () => {
    const { cleanText } = await import("@/lib/enquiry");
    expect(cleanText(" a\u0000b ")).toBe("a b");
    expect(cleanText("line 1\r\nline 2\u0007", true)).toBe("line 1\nline 2");
  });
});

describe("admin lead access", () => {
  it("refuses to list or update enquiries without an admin session", async () => {
    const list = await import("@/app/api/admin/enquiries/route");
    const item = await import("@/app/api/admin/enquiries/[id]/route");
    expect((await list.GET()).status).toBe(401);
    const patch = new Request("http://localhost/api/admin/enquiries/1", { method: "PATCH", body: JSON.stringify({ status: "reviewed" }) });
    expect((await item.PATCH(patch, { params: Promise.resolve({ id: "1" }) })).status).toBe(401);
    expect((await item.DELETE(patch, { params: Promise.resolve({ id: "1" }) })).status).toBe(401);
  });

  it("reads enquiries with the admin's client and falls back before migration 0008", async () => {
    const { selectAdminEnquiries } = await import("@/lib/enquiries-admin");
    const results = [
      { data: null, error: { code: "42703", message: "column enquiries.source_page does not exist" } },
      { data: [{ id: "1", name: "A", status: "new" }], error: null },
    ];
    const client = { from: () => ({ select: () => ({ order: () => Promise.resolve(results.shift()) }) }) };
    const { enquiries, error } = await selectAdminEnquiries(client as never);
    expect(error).toBe(false);
    expect(enquiries[0].source_page).toBeNull();
  });
});

describe("migration 0008 permissions", () => {
  const sql = readFileSync(join(process.cwd(), "supabase/migrations/0008_enquiry_intake.sql"), "utf8")
    .split("\n")
    .filter((l) => !l.trim().startsWith("--"))
    .join("\n");

  it("never grants anonymous read, update or delete on enquiries", () => {
    expect(sql).not.toMatch(/grant\s+[^;]*\b(select|update|delete)\b[^;]*on\s+table\s+enquiries\s+to\s+[^;]*anon/i);
    expect(sql).toMatch(/revoke select, update, delete on table enquiries from anon/i);
  });

  it("limits public inserts to submitted columns, with consent, as status 'new'", () => {
    expect(sql).toMatch(/grant insert \(name, email, organization, role, country, interests, timeline, message, consent, source_page, submission_id\)/);
    expect(sql).toMatch(/with check \(consent = true and status = 'new'\)/);
    expect(sql).not.toMatch(/\bdrop\s+(table|column)\b|\bdelete\s+from\b|\btruncate\b/i);
  });
});
