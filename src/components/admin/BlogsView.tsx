"use client";

import { useMemo, useState } from "react";
import { BlogBody } from "@/components/insights/BlogBody";
import { cx } from "@/components/ui/primitives";
import { estimateReadingMinutes, parseBlogMarkdown } from "@/lib/blog-markdown";
import type { BlogRecord } from "@/lib/blogs";
import { BTN, ConfirmButton, EmptyState, Panel, SearchInput, Segmented, StatusPill, adminFetch, fmtDate } from "./admin-ui";

type Filter = "all" | "published" | "draft";

const slugify = (s: string) =>
  s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

interface Draft {
  id: string | null;
  status: "draft" | "published";
  title: string;
  slug: string;
  slugTouched: boolean;
  category: string;
  readingMinutes: number;
  dek: string;
  bodyMd: string;
}

const EMPTY: Draft = {
  id: null,
  status: "draft",
  title: "",
  slug: "",
  slugTouched: false,
  category: "Field guide",
  readingMinutes: 4,
  dek: "",
  bodyMd: "## First section\n\nWrite a paragraph here.\n\n- A bullet point\n- Another bullet point\n\n> **Takeaway:** one sentence readers should remember.",
};

const fromRecord = (b: BlogRecord): Draft => ({
  id: b.id,
  status: b.status,
  title: b.title,
  slug: b.slug,
  slugTouched: true,
  category: b.category,
  readingMinutes: b.reading_minutes,
  dek: b.dek,
  bodyMd: b.body_md,
});

const FIELD = "mt-1.5 block w-full rounded-lg border border-line bg-white px-3.5 text-sm text-ink focus-visible:border-ink";

export function BlogsView({
  blogs,
  setBlogs,
  editing,
  setEditing,
  initialFilter,
  notify,
}: {
  blogs: BlogRecord[];
  setBlogs: (fn: (prev: BlogRecord[]) => BlogRecord[]) => void;
  /** null = list; "new" = new draft; otherwise the id being edited. */
  editing: string | null;
  setEditing: (v: string | null) => void;
  initialFilter: Filter;
  notify: (kind: "ok" | "error", text: string) => void;
}) {
  const [filter, setFilter] = useState<Filter>(initialFilter);
  const [query, setQuery] = useState("");

  const counts = useMemo(
    () => ({
      all: blogs.length,
      published: blogs.filter((b) => b.status === "published").length,
      draft: blogs.filter((b) => b.status === "draft").length,
    }),
    [blogs],
  );

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blogs.filter(
      (b) => (filter === "all" || b.status === filter) && (!q || b.title.toLowerCase().includes(q) || b.category.toLowerCase().includes(q)),
    );
  }, [blogs, filter, query]);

  const categories = useMemo(() => [...new Set(blogs.map((b) => b.category))].sort(), [blogs]);

  const replace = (saved: BlogRecord) =>
    setBlogs((prev) => (prev.some((b) => b.id === saved.id) ? prev.map((b) => (b.id === saved.id ? saved : b)) : [saved, ...prev]));

  const togglePublish = async (b: BlogRecord) => {
    const next = b.status === "published" ? "draft" : "published";
    const res = await adminFetch<{ blog?: BlogRecord }>(`/api/admin/blogs/${b.id}`, {
      method: "PATCH",
      body: JSON.stringify({ status: next }),
    });
    if (!res.ok || !res.data.blog) return notify("error", res.data.error ?? "Could not change the post status.");
    replace(res.data.blog);
    notify("ok", next === "published" ? `Published “${b.title}”.` : `“${b.title}” moved back to drafts and hidden from the site.`);
  };

  const remove = async (b: BlogRecord) => {
    const res = await adminFetch(`/api/admin/blogs/${b.id}`, { method: "DELETE" });
    if (!res.ok) return notify("error", res.data.error ?? "Could not delete the post.");
    setBlogs((prev) => prev.filter((x) => x.id !== b.id));
    if (editing === b.id) setEditing(null);
    notify("ok", `Deleted “${b.title}”.`);
  };

  if (editing) {
    const record = editing === "new" ? null : blogs.find((b) => b.id === editing);
    return (
      <Editor
        key={editing}
        initial={record ? fromRecord(record) : EMPTY}
        categories={categories}
        onCancel={() => setEditing(null)}
        onSaved={(saved, message) => {
          replace(saved);
          notify("ok", message);
          setEditing(null);
        }}
        onError={(m) => notify("error", m)}
      />
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <SearchInput id="blog-search" label="Search posts" value={query} onChange={setQuery} placeholder="Search title or category" />
        <Segmented<Filter>
          label="Filter by status"
          value={filter}
          onChange={setFilter}
          options={[
            { value: "all", label: "All", count: counts.all },
            { value: "published", label: "Published", count: counts.published },
            { value: "draft", label: "Drafts", count: counts.draft },
          ]}
        />
      </div>

      <Panel>
        <p className="border-b border-line px-5 py-3 text-xs text-ink-3" aria-live="polite">
          {shown.length} of {blogs.length} posts · drafts are never shown on the public site
        </p>
        {shown.length === 0 ? (
          <div className="p-5">
            <EmptyState title={blogs.length ? "No posts match" : "No posts yet"}>
              {blogs.length ? (
                "Try another search or filter."
              ) : (
                <>
                  Create a draft, or run <code className="font-mono text-xs">supabase/migrations/0004_seed_blogs.sql</code> to load
                  the starter articles.
                </>
              )}
            </EmptyState>
          </div>
        ) : (
          <ul className="divide-y divide-line">
            {shown.map((b) => (
              <li key={b.id} className="flex flex-col gap-3 px-5 py-4 md:flex-row md:items-center md:gap-6">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusPill status={b.status} />
                    <span className="text-xs text-ink-3">{b.category}</span>
                    <span className="text-xs text-ink-3" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-xs text-ink-3">
                      {b.status === "published" ? `Published ${fmtDate(b.published_at)}` : `Edited ${fmtDate(b.updated_at)}`}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditing(b.id)}
                    className="mt-1.5 block max-w-full truncate text-left font-display text-lg text-ink hover:text-signal"
                  >
                    {b.title}
                  </button>
                  <p className="truncate font-mono text-[0.6875rem] text-ink-3">/insights/{b.slug}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button type="button" onClick={() => setEditing(b.id)} className={BTN.secondary}>
                    Edit
                  </button>
                  <button type="button" onClick={() => togglePublish(b)} className={b.status === "published" ? BTN.secondary : BTN.dark}>
                    {b.status === "published" ? "Unpublish" : "Publish"}
                  </button>
                  {b.status === "published" && (
                    <a href={`/insights/${b.slug}`} target="_blank" rel="noopener noreferrer" className={BTN.ghost}>
                      View ↗<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  )}
                  <ConfirmButton onConfirm={() => remove(b)}>Delete</ConfirmButton>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </div>
  );
}

function Counter({ value, min, max }: { value: number; min: number; max: number }) {
  const ok = value >= min && value <= max;
  return (
    <span className={cx("font-mono text-[0.6875rem]", ok ? "text-verdigris" : "text-ink-3")}>
      {value} / {min}–{max}
    </span>
  );
}

function Editor({
  initial,
  categories,
  onCancel,
  onSaved,
  onError,
}: {
  initial: Draft;
  categories: string[];
  onCancel: () => void;
  onSaved: (b: BlogRecord, message: string) => void;
  onError: (m: string) => void;
}) {
  const [d, setD] = useState<Draft>(initial);
  const [tab, setTab] = useState<"write" | "preview">("write");
  const [saving, setSaving] = useState(false);
  const set = <K extends keyof Draft>(k: K, v: Draft[K]) => setD((p) => ({ ...p, [k]: v }));
  const sections = useMemo(() => parseBlogMarkdown(d.bodyMd), [d.bodyMd]);
  const isLive = d.id !== null && initial.status === "published";
  const missing = !d.title.trim() || !d.dek.trim() || !d.bodyMd.trim() || !SLUG_RE.test(d.slug);

  const save = async (status: "draft" | "published") => {
    if (missing) return onError("Title, a valid URL slug, summary and content are all required.");
    setSaving(true);
    const payload = {
      title: d.title,
      slug: d.slug,
      category: d.category.trim() || "Field guide",
      reading_minutes: d.readingMinutes,
      dek: d.dek,
      body_md: d.bodyMd,
      status,
    };
    const res = await adminFetch<{ blog?: BlogRecord }>(d.id ? `/api/admin/blogs/${d.id}` : "/api/admin/blogs", {
      method: d.id ? "PATCH" : "POST",
      body: JSON.stringify(payload),
    });
    setSaving(false);
    if (!res.ok || !res.data.blog) return onError(res.data.error ?? "Could not save the post.");
    const t = res.data.blog.title;
    onSaved(
      res.data.blog,
      status === "published" ? (isLive ? `Saved changes to “${t}”.` : `Published “${t}”.`) : isLive ? `“${t}” unpublished and saved as a draft.` : `Saved draft “${t}”.`,
    );
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        save(isLive ? "published" : "draft");
      }}
      className="grid grid-cols-1 gap-5 xl:grid-cols-12"
    >
      <Panel
        className="xl:col-span-8"
        title={d.id ? "Edit post" : "New draft"}
        action={
          <Segmented<"write" | "preview">
            label="Editor mode"
            value={tab}
            onChange={setTab}
            options={[
              { value: "write", label: "Write" },
              { value: "preview", label: "Preview" },
            ]}
          />
        }
      >
        {tab === "write" ? (
          <div className="space-y-4 p-5">
            <div>
              <label htmlFor="post-title" className="text-xs font-medium text-ink">
                Title
              </label>
              <input
                id="post-title"
                required
                value={d.title}
                onChange={(e) => {
                  const title = e.target.value;
                  setD((p) => ({ ...p, title, slug: p.slugTouched ? p.slug : slugify(title) }));
                }}
                className={cx(FIELD, "min-h-11 font-display text-lg")}
              />
              <p className="mt-1 text-right">
                <Counter value={d.title.length} min={10} max={48} />
              </p>
            </div>
            <div>
              <div className="flex items-baseline justify-between gap-3">
                <label htmlFor="post-dek" className="text-xs font-medium text-ink">
                  Summary <span className="font-normal text-ink-3">(shown on cards and used as the search description)</span>
                </label>
                <Counter value={d.dek.length} min={140} max={160} />
              </div>
              <textarea id="post-dek" required rows={2} value={d.dek} onChange={(e) => set("dek", e.target.value)} className={cx(FIELD, "py-2.5")} />
            </div>
            <div>
              <label htmlFor="post-body" className="text-xs font-medium text-ink">
                Article
              </label>
              <p id="post-body-help" className="mt-0.5 text-xs text-ink-3">
                <code className="font-mono">## Heading</code> starts a section · <code className="font-mono">### Sub-heading</code> ·{" "}
                <code className="font-mono">- item</code> or <code className="font-mono">1. item</code> for lists ·{" "}
                <code className="font-mono">&gt; text</code> for a takeaway · <code className="font-mono">**bold**</code> · blank line between
                paragraphs
              </p>
              <textarea
                id="post-body"
                required
                aria-describedby="post-body-help"
                rows={22}
                value={d.bodyMd}
                onChange={(e) => set("bodyMd", e.target.value)}
                className={cx(FIELD, "py-3 font-mono text-[0.8125rem] leading-relaxed")}
              />
            </div>
          </div>
        ) : (
          <div className="p-5 [overflow-wrap:anywhere] sm:p-8">
            <p className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-ink-3">
              <span className="text-signal">{d.category || "Field guide"}</span> · {d.readingMinutes} min read
            </p>
            <h1 className="mt-3 font-display text-headline font-light text-ink">{d.title || "Untitled post"}</h1>
            <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-ink-2">{d.dek}</p>
            <div className="prose-editorial mt-6 max-w-[68ch] border-t border-line pt-2">
              {sections.length ? <BlogBody sections={sections} reveal={false} /> : <p>Nothing to preview yet.</p>}
            </div>
          </div>
        )}
      </Panel>

      <div className="space-y-5 xl:col-span-4">
        <Panel title="Publishing">
          <div className="space-y-4 p-5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-ink-3">Status</span>
              <StatusPill status={d.id ? initial.status : "draft"} />
            </div>
            <div className="grid gap-2">
              {isLive ? (
                <>
                  <button type="submit" disabled={saving} className={BTN.primary}>
                    {saving ? "Saving…" : "Save changes"}
                  </button>
                  <button type="button" disabled={saving} onClick={() => save("draft")} className={BTN.secondary}>
                    Unpublish and save as draft
                  </button>
                </>
              ) : (
                <>
                  <button type="button" disabled={saving} onClick={() => save("published")} className={BTN.primary}>
                    {saving ? "Saving…" : "Publish to Insights"}
                  </button>
                  <button type="submit" disabled={saving} className={BTN.secondary}>
                    Save draft
                  </button>
                </>
              )}
              <button type="button" onClick={onCancel} className={BTN.ghost}>
                Back to all posts
              </button>
            </div>
            <p className="text-xs leading-relaxed text-ink-3">
              Published posts appear on /insights and the homepage at once. Drafts stay private to this dashboard.
            </p>
          </div>
        </Panel>

        <Panel title="Details">
          <div className="space-y-4 p-5">
            <div>
              <label htmlFor="post-slug" className="text-xs font-medium text-ink">
                URL slug
              </label>
              <div className="mt-1.5 flex items-center rounded-lg border border-line bg-paper text-sm focus-within:border-ink">
                <span className="pl-3 font-mono text-xs text-ink-3">/insights/</span>
                <input
                  id="post-slug"
                  required
                  value={d.slug}
                  aria-invalid={!!d.slug && !SLUG_RE.test(d.slug)}
                  onChange={(e) => setD((p) => ({ ...p, slug: slugify(e.target.value), slugTouched: true }))}
                  className="min-h-10 w-full min-w-0 rounded-r-lg bg-white px-2 font-mono text-xs text-ink focus-visible:outline-none"
                />
              </div>
              {isLive && <p className="mt-1 text-xs text-ink-3">Changing the slug of a live post breaks links to it.</p>}
            </div>
            <div>
              <label htmlFor="post-category" className="text-xs font-medium text-ink">
                Category
              </label>
              <input
                id="post-category"
                list="post-categories"
                value={d.category}
                onChange={(e) => set("category", e.target.value)}
                className={cx(FIELD, "min-h-10")}
              />
              <datalist id="post-categories">
                {categories.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </div>
            <div>
              <label htmlFor="post-minutes" className="text-xs font-medium text-ink">
                Reading time (minutes)
              </label>
              <div className="mt-1.5 flex gap-2">
                <input
                  id="post-minutes"
                  type="number"
                  min={1}
                  max={60}
                  value={d.readingMinutes}
                  onChange={(e) => set("readingMinutes", Math.max(1, Number(e.target.value) || 1))}
                  className="block min-h-10 w-24 rounded-lg border border-line bg-white px-3 text-sm text-ink focus-visible:border-ink"
                />
                <button type="button" onClick={() => set("readingMinutes", estimateReadingMinutes(d.bodyMd))} className={BTN.secondary}>
                  Estimate
                </button>
              </div>
            </div>
          </div>
        </Panel>

        <Panel title="Outline">
          {sections.length ? (
            <ol className="space-y-1 p-5 text-sm text-ink-2">
              {sections.map((s, i) => (
                <li key={s.id} className="flex gap-2">
                  <span className="font-mono text-xs text-ink-3">{String(i + 1).padStart(2, "0")}</span>
                  <span className="min-w-0 truncate">{s.heading}</span>
                </li>
              ))}
            </ol>
          ) : (
            <p className="p-5 text-sm text-ink-3">Add “## Heading” lines to build the table of contents.</p>
          )}
        </Panel>
      </div>
    </form>
  );
}
