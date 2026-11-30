import { beforeEach, describe, expect, it, vi } from "vitest";

/**
 * Data-layer tests with a fake Supabase query builder: no network, no real
 * credentials, no production data. Each query records its calls so the tests
 * can assert the published-only filter is always applied.
 */
type Result = { data: unknown; error: { code?: string; message?: string } | null };
const calls: { columns: string; filters: [string, unknown][] }[] = [];
let results: Result[] = [];
let configured = true;

function fakeClient() {
  return {
    from: () => ({
      select: (columns: string) => {
        const entry = { columns, filters: [] as [string, unknown][] };
        calls.push(entry);
        const result = results.shift() ?? { data: [], error: null };
        const builder = {
          eq: (col: string, val: unknown) => (entry.filters.push([col, val]), builder),
          order: () => builder,
          limit: () => builder,
          maybeSingle: () => Promise.resolve(result),
          then: (resolve: (r: Result) => unknown) => Promise.resolve(result).then(resolve),
        };
        return builder;
      },
    }),
  };
}

vi.mock("@/lib/supabase", () => ({
  getSupabaseClient: () => (configured ? fakeClient() : null),
}));

const row = (slug: string, extra: Record<string, unknown> = {}) => ({
  id: slug,
  slug,
  title: `Title ${slug}`,
  dek: "Summary",
  category: "Privacy",
  body_md: "## A\n\ntext",
  reading_minutes: 4,
  status: "published",
  published_at: "2026-11-27T10:00:00Z",
  created_at: "2026-11-20T00:00:00Z",
  updated_at: "2026-11-27T10:00:00Z",
  ...extra,
});

const MISSING_INTRO = { code: "42703", message: "column blogs.intro does not exist" };

beforeEach(() => {
  calls.length = 0;
  results = [];
  configured = true;
});

describe("fetchPublishedBlogs", () => {
  it("returns published posts and always filters on status = published", async () => {
    const { fetchPublishedBlogs } = await import("@/lib/blogs");
    results = [{ data: [row("a", { intro: "  Context.  " }), row("b")], error: null }];
    const res = await fetchPublishedBlogs(10);
    expect(res.status).toBe("ok");
    expect(res.blogs.map((b) => b.slug)).toEqual(["a", "b"]);
    expect(res.blogs[0].intro).toBe("Context.");
    expect(res.blogs[1].intro).toBeNull();
    expect(calls[0].filters).toContainEqual(["status", "published"]);
    expect(calls[0].columns).toContain("intro");
  });

  it("falls back to the legacy columns when migration 0007 is not applied", async () => {
    const { fetchPublishedBlogs } = await import("@/lib/blogs");
    results = [{ data: null, error: MISSING_INTRO }, { data: [row("a")], error: null }];
    const res = await fetchPublishedBlogs(11);
    expect(res.status).toBe("ok");
    expect(res.blogs[0].intro).toBeNull();
    expect(calls).toHaveLength(2);
    expect(calls[1].columns).not.toContain("intro");
    expect(calls[1].filters).toContainEqual(["status", "published"]);
  });

  it("reports backend errors instead of returning an empty blog", async () => {
    const { fetchPublishedBlogs } = await import("@/lib/blogs");
    results = [{ data: null, error: { code: "500", message: "boom" } }];
    expect(await fetchPublishedBlogs(12)).toEqual({ blogs: [], status: "error" });
  });

  it("reports a missing Supabase configuration", async () => {
    const { fetchPublishedBlogs } = await import("@/lib/blogs");
    configured = false;
    expect(await fetchPublishedBlogs(13)).toEqual({ blogs: [], status: "unconfigured" });
  });
});

describe("fetchPublishedBlogBySlug", () => {
  it("queries by slug and published status", async () => {
    const { fetchPublishedBlogBySlug } = await import("@/lib/blogs");
    results = [{ data: row("soc-2"), error: null }];
    const res = await fetchPublishedBlogBySlug("soc-2");
    expect(res.status).toBe("ok");
    expect(res.blog?.slug).toBe("soc-2");
    expect(calls[0].filters).toEqual([
      ["slug", "soc-2"],
      ["status", "published"],
    ]);
  });

  it("treats unknown or unpublished slugs as not found, distinct from errors", async () => {
    const { fetchPublishedBlogBySlug } = await import("@/lib/blogs");
    results = [{ data: null, error: null }];
    expect(await fetchPublishedBlogBySlug("draft-post")).toEqual({ blog: null, status: "ok" });
    results = [{ data: null, error: { code: "500", message: "down" } }];
    expect(await fetchPublishedBlogBySlug("any-post")).toEqual({ blog: null, status: "error" });
  });
});

describe("parseIntroInput", () => {
  it("distinguishes absent, cleared, text and too-long input", async () => {
    const { parseIntroInput, BLOG_INTRO_MAX } = await import("@/lib/blogs");
    expect(parseIntroInput(undefined)).toEqual({});
    expect(parseIntroInput("   ")).toEqual({ intro: null });
    expect(parseIntroInput(" Hello ")).toEqual({ intro: "Hello" });
    expect(parseIntroInput("x".repeat(BLOG_INTRO_MAX + 1)).error).toBeTruthy();
    expect(parseIntroInput(42).error).toBeTruthy();
  });
});

describe("blog SEO", () => {
  it("builds canonical, Open Graph and article metadata from the post", async () => {
    const { pageMetadata } = await import("@/lib/seo");
    const { absoluteUrl } = await import("@/lib/site");
    const meta = pageMetadata({ title: "T", description: "D", path: "/blog/x", type: "article", image: "https://cdn.test/a.jpg" });
    expect(meta.alternates?.canonical).toBe(absoluteUrl("/blog/x"));
    expect(meta.openGraph).toMatchObject({ type: "article", url: absoluteUrl("/blog/x") });
    expect(JSON.stringify(meta.openGraph)).toContain("https://cdn.test/a.jpg");
  });

  it("emits BlogPosting JSON-LD without an invented author or image", async () => {
    const { blogPostingJsonLd } = await import("@/components/blog/BlogArticle");
    const { normalizeBlog } = await import("@/lib/blogs");
    const ld = blogPostingJsonLd(normalizeBlog(row("x") as never));
    expect(ld["@type"]).toBe("BlogPosting");
    expect(ld).not.toHaveProperty("author");
    expect(ld).not.toHaveProperty("image");
    expect(ld.datePublished).toBe("2026-11-27");
  });
});

describe("related content", () => {
  it("links only catalogue entries a post actually names", async () => {
    const { standardsMentionedIn } = await import("@/lib/blog-related");
    const slugs = standardsMentionedIn({
      title: "SOC 2 and ISO/IEC 27001",
      dek: "",
      body_md: "Teams running ISO/IEC 27001 often add ISO/IEC 27701. Not ISO/IEC 270019.",
    }).map((e) => e.slug);
    expect(slugs).toEqual(["soc-reports", "iso-iec-27001", "iso-iec-27701"]);
  });

  it("prefers posts from the same category and never repeats the current post", async () => {
    const { relatedPosts } = await import("@/lib/blog-related");
    const { normalizeBlog } = await import("@/lib/blogs");
    const all = [row("cur"), row("other", { category: "AI governance" }), row("same")].map((r) => normalizeBlog(r as never));
    expect(relatedPosts(all[0], all).map((b) => b.slug)).toEqual(["same", "other"]);
  });
});
