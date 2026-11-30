"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Logo } from "@/components/brand/Logo";
import { cx } from "@/components/ui/primitives";
import type { BlogRecord } from "@/lib/blogs";
import { BTN, EmptyState, Panel, StatusPill, fmtDate } from "./admin-ui";
import { BlogsView } from "./BlogsView";
import { EnquiriesView } from "./EnquiriesView";
import { UpdatesView } from "./UpdatesView";
import type { AdminView, EnquiryRecord, EnquiryStatus, UpdateRecord } from "./types";

export type { EnquiryRecord } from "./types";

const TITLES: Record<AdminView, string> = {
  overview: "Overview",
  updates: "Regulatory Updates & Radar",
  enquiries: "Enquiries",
  blogs: "Blogs & drafts",
};

type Toast = { id: number; kind: "ok" | "error"; text: string };

export function AdminDashboard({
  adminEmail,
  initialEnquiries,
  initialBlogs,
  initialUpdates = [],
  introSupported = true,
  loadErrors = [],
}: {
  adminEmail: string;
  initialEnquiries: EnquiryRecord[];
  initialBlogs: BlogRecord[];
  initialUpdates?: UpdateRecord[];
  /** False until migration 0007 adds blogs.intro; the editor then disables the field. */
  introSupported?: boolean;
  /** Tables that failed to load server-side (shown as a banner, not silently empty). */
  loadErrors?: string[];
}) {
  const router = useRouter();
  const [view, setView] = useState<AdminView>("overview");
  const [enquiries, setEnquiries] = useState(initialEnquiries);
  const [blogs, setBlogs] = useState(initialBlogs);
  const [updates, setUpdates] = useState(initialUpdates);
  const [selectedEnquiry, setSelectedEnquiry] = useState<string | null>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const [enquiryFilter, setEnquiryFilter] = useState<"all" | EnquiryStatus>("all");
  const [blogFilter, setBlogFilter] = useState<"all" | "published" | "draft">("all");
  const [navOpen, setNavOpen] = useState(false);
  const [toast, setToast] = useState<Toast | null>(null);
  const [signingOut, setSigningOut] = useState(false);
  const mainRef = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  const refreshUpdates = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/updates");
      if (res.ok) {
        const data = await res.json();
        if (data.updates) setUpdates(data.updates);
      }
    } catch {
      // Ignored
    }
  }, []);

  const kpi = {
    total: enquiries.length,
    fresh: enquiries.filter((e) => e.status === "new").length,
    published: blogs.filter((b) => b.status === "published").length,
    drafts: blogs.filter((b) => b.status === "draft").length,
    updateDrafts: updates.filter((u) => !u.published).length,
    updatePublished: updates.filter((u) => u.published).length,
  };

  const notify = (kind: Toast["kind"], text: string) => setToast({ id: Date.now(), kind, text });

  useEffect(() => {
    if (!toast || toast.kind === "error") return;
    const t = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(t);
  }, [toast]);

  // Mobile drawer: Escape closes it and returns focus to the menu button.
  useEffect(() => {
    if (!navOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setNavOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [navOpen]);

  const go = (
    next: AdminView,
    opts: { enquiry?: string | null; edit?: string | null; enquiryFilter?: "all" | EnquiryStatus; blogFilter?: "all" | "published" | "draft" } = {},
  ) => {
    setView(next);
    setNavOpen(false);
    if (opts.enquiry !== undefined) setSelectedEnquiry(opts.enquiry);
    if (opts.edit !== undefined) setEditing(opts.edit);
    if (opts.enquiryFilter) setEnquiryFilter(opts.enquiryFilter);
    if (opts.blogFilter) setBlogFilter(opts.blogFilter);
    if (next !== "blogs" && opts.edit === undefined) setEditing(null);
    requestAnimationFrame(() => mainRef.current?.focus());
  };

  const signOut = async () => {
    setSigningOut(true);
    await fetch("/api/admin/logout", { method: "POST" }).catch(() => undefined);
    router.refresh();
  };

  const nav: { id: AdminView; label: string; badge?: number; badgeLabel?: string; icon: ReactNode }[] = [
    { id: "overview", label: "Overview", icon: <IconGrid /> },
    { id: "updates", label: "Regulatory updates", badge: kpi.updateDrafts, badgeLabel: "drafts", icon: <IconBell /> },
    { id: "blogs", label: "Blogs & drafts", badge: kpi.drafts, badgeLabel: "drafts", icon: <IconDoc /> },
    { id: "enquiries", label: "Enquiries", badge: kpi.fresh, badgeLabel: "new", icon: <IconInbox /> },
  ];

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 px-5 pt-6 pb-5">
        <Logo tone="paper" />
        <span className="rounded border border-white/20 px-1.5 py-0.5 font-mono text-[0.625rem] tracking-[0.14em] text-signal-on-ink">
          ADMIN
        </span>
      </div>
      <nav aria-label="Admin" className="flex-1 px-3 py-2">
        <ul className="space-y-1">
          {nav.map((n) => {
            const on = view === n.id;
            return (
              <li key={n.id}>
                <button
                  type="button"
                  onClick={() => go(n.id)}
                  aria-current={on ? "page" : undefined}
                  className={cx(
                    "flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-sm transition-colors",
                    on ? "bg-white/10 text-paper shadow-[inset_2px_0_0_var(--color-signal-on-ink)]" : "text-mist hover:bg-white/5 hover:text-paper",
                  )}
                >
                  <span className={on ? "text-signal-on-ink" : "text-mist-2"}>{n.icon}</span>
                  <span className="flex-1 text-left">{n.label}</span>
                  {!!n.badge && (
                    <span className="rounded-full bg-signal px-2 py-0.5 font-mono text-[0.6875rem] text-paper">
                      {n.badge}
                      <span className="sr-only"> {n.badgeLabel}</span>
                    </span>
                  )}
                </button>
              </li>
            );
          })}
          <li className="pt-3">
            <a
              href="/latest-updates"
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm text-mist transition-colors hover:bg-white/5 hover:text-paper"
            >
              <span className="text-mist-2">
                <IconExternal />
              </span>
              View live site ↗<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        </ul>
      </nav>
      <div className="border-t border-white/10 px-5 py-4">
        <p className="text-[0.6875rem] uppercase tracking-[0.1em] text-mist-2">Signed in as</p>
        <p className="mt-0.5 truncate text-sm text-paper" title={adminEmail}>
          {adminEmail}
        </p>
        <button
          type="button"
          onClick={signOut}
          disabled={signingOut}
          className="mt-3 inline-flex min-h-9 w-full items-center justify-center rounded-lg border border-white/15 text-sm text-paper transition-colors hover:border-signal-on-ink hover:text-signal-on-ink disabled:opacity-60"
        >
          {signingOut ? "Signing out…" : "Sign out"}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-dvh bg-paper lg:pl-[248px]">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[248px] bg-night lg:block">{sidebar}</aside>

      {/* Mobile drawer */}
      {navOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button type="button" aria-label="Close menu" className="absolute inset-0 bg-night/60" onClick={() => setNavOpen(false)} />
          <aside id="admin-drawer" className="absolute inset-y-0 left-0 w-[min(280px,85vw)] overflow-y-auto bg-night shadow-2xl">
            {sidebar}
          </aside>
        </div>
      )}

      {/* Top bar */}
      <header className="sticky top-0 z-20 border-b border-line bg-paper/90 backdrop-blur" style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}>
        <div className="flex min-h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
          <button
            ref={menuButton}
            type="button"
            onClick={() => setNavOpen(true)}
            aria-expanded={navOpen}
            aria-controls="admin-drawer"
            className="-ml-1 inline-flex size-10 items-center justify-center rounded-lg text-ink hover:bg-paper-2 lg:hidden"
          >
            <span className="sr-only">Open menu</span>
            <svg viewBox="0 0 20 20" className="size-5" aria-hidden="true">
              <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
          <div className="min-w-0 flex-1">
            <nav aria-label="Breadcrumb" className="text-xs text-ink-3">
              <ol className="flex items-center gap-1.5">
                <li>
                  <button type="button" onClick={() => go("overview")} className="hover:text-ink">
                    Admin
                  </button>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-ink-2">
                  {view === "blogs" && editing ? (editing === "new" ? "New draft" : "Edit post") : TITLES[view]}
                </li>
              </ol>
            </nav>
            <h1 className="truncate text-lg font-semibold text-ink">{TITLES[view]}</h1>
          </div>
          {view === "blogs" && !editing && (
            <button type="button" onClick={() => setEditing("new")} className={BTN.primary}>
              + New draft
            </button>
          )}
        </div>
      </header>

      <div ref={mainRef} tabIndex={-1} className="space-y-6 px-4 py-6 focus:outline-none sm:px-6 lg:px-8 lg:py-8">
        {loadErrors.length > 0 && (
          <div role="alert" className="rounded-lg border-l-2 border-signal bg-signal-soft/60 px-4 py-3 text-sm text-ink">
            Could not load {loadErrors.join(" and ")} from Supabase. Check that the admin policies in
            <code className="mx-1 font-mono text-xs">supabase/migrations/0005_admin_policies.sql</code> have been applied.
          </div>
        )}

        {/* KPI strip */}
        <ul className="grid grid-cols-2 gap-3 xl:grid-cols-4">
          <Kpi label="Total enquiries" value={kpi.total} onClick={() => go("enquiries", { enquiryFilter: "all", enquiry: null })} />
          <Kpi label="New enquiries" value={kpi.fresh} accent="signal" onClick={() => go("enquiries", { enquiryFilter: "new", enquiry: null })} />
          <Kpi label="Update drafts to review" value={kpi.updateDrafts} accent={kpi.updateDrafts > 0 ? "signal" : undefined} onClick={() => go("updates")} />
          <Kpi label="Published blogs" value={kpi.published} accent="verdigris" onClick={() => go("blogs", { blogFilter: "published", edit: null })} />
        </ul>

        {view === "overview" && (
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            <Panel
              title="Latest enquiries"
              action={
                <button type="button" onClick={() => go("enquiries")} className="text-xs text-signal hover:underline">
                  View all
                </button>
              }
            >
              {enquiries.length === 0 ? (
                <div className="p-5">
                  <EmptyState title="No enquiries yet" />
                </div>
              ) : (
                <ul className="divide-y divide-line">
                  {enquiries.slice(0, 6).map((e) => (
                    <li key={e.id}>
                      <button
                        type="button"
                        onClick={() => go("enquiries", { enquiry: e.id, enquiryFilter: "all" })}
                        className="flex w-full items-center gap-3 px-5 py-3 text-left hover:bg-paper"
                      >
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm text-ink">{e.name}</span>
                          <span className="block truncate text-xs text-ink-3">{e.organization}</span>
                        </span>
                        <StatusPill status={e.status} />
                        <span className="hidden w-24 text-right font-mono text-[0.6875rem] text-ink-3 sm:block">{fmtDate(e.created_at)}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </Panel>
            <Panel
              title="Recently edited posts"
              action={
                <button type="button" onClick={() => go("blogs", { edit: "new" })} className="text-xs text-signal hover:underline">
                  New draft
                </button>
              }
            >
              {blogs.length === 0 ? (
                <div className="p-5">
                  <EmptyState title="No posts yet" />
                </div>
              ) : (
                <ul className="divide-y divide-line">
                  {[...blogs]
                    .sort((a, b) => b.updated_at.localeCompare(a.updated_at))
                    .slice(0, 6)
                    .map((b) => (
                      <li key={b.id}>
                        <button
                          type="button"
                          onClick={() => go("blogs", { edit: b.id })}
                          className="flex w-full items-center gap-3 px-5 py-3 text-left hover:bg-paper"
                        >
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm text-ink">{b.title}</span>
                            <span className="block truncate text-xs text-ink-3">{b.category}</span>
                          </span>
                          <StatusPill status={b.status} />
                          <span className="hidden w-24 text-right font-mono text-[0.6875rem] text-ink-3 sm:block">{fmtDate(b.updated_at)}</span>
                        </button>
                      </li>
                    ))}
                </ul>
              )}
            </Panel>
          </div>
        )}

        {view === "enquiries" && (
          <EnquiriesView
            key={`enq-${enquiryFilter}`}
            enquiries={enquiries}
            setEnquiries={setEnquiries}
            selectedId={selectedEnquiry}
            setSelectedId={setSelectedEnquiry}
            initialFilter={enquiryFilter}
            notify={notify}
          />
        )}

        {view === "updates" && (
          <UpdatesView updates={updates} onRefresh={refreshUpdates} />
        )}

        {view === "blogs" && (
          <BlogsView
            key={`blog-${blogFilter}`}
            blogs={blogs}
            setBlogs={setBlogs}
            editing={editing}
            setEditing={setEditing}
            initialFilter={blogFilter}
            introSupported={introSupported}
            notify={notify}
          />
        )}
      </div>

      {/* Toasts */}
      <div aria-live="polite" className="pointer-events-none fixed right-4 bottom-4 z-50 flex max-w-sm flex-col gap-2" style={{ marginBottom: "env(safe-area-inset-bottom, 0px)" }}>
        {toast && (
          <div
            key={toast.id}
            role={toast.kind === "error" ? "alert" : "status"}
            className={cx(
              "pointer-events-auto flex items-start gap-3 rounded-lg border-l-2 px-4 py-3 text-sm shadow-lg",
              toast.kind === "error" ? "border-signal bg-white text-ink" : "border-verdigris bg-night text-paper",
            )}
          >
            <span className="flex-1">{toast.text}</span>
            <button type="button" onClick={() => setToast(null)} className="text-xs opacity-70 hover:opacity-100">
              Dismiss
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function Kpi({ label, value, accent, onClick }: { label: string; value: number; accent?: "signal" | "verdigris"; onClick: () => void }) {
  return (
    <li>
      <button
        type="button"
        onClick={onClick}
        className="group block h-full w-full rounded-xl border border-line bg-white p-4 text-left shadow-[0_1px_2px_rgb(7_17_29/0.04)] transition-colors hover:border-ink sm:p-5"
      >
        <span className="block text-xs font-medium text-ink-3">{label}</span>
        <span
          className={cx(
            "mt-2 block font-display text-[2rem] leading-none",
            accent === "signal" ? "text-signal" : accent === "verdigris" ? "text-verdigris" : "text-ink",
          )}
        >
          {value}
        </span>
      </button>
    </li>
  );
}

const ico = "size-[1.125rem]";
function IconBell() {
  return (
    <svg viewBox="0 0 20 20" className={ico} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM11.73 17a2 2 0 01-3.46 0" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconGrid() {
  return (
    <svg viewBox="0 0 20 20" className={ico} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="3" width="6" height="6" rx="1.2" />
      <rect x="11" y="3" width="6" height="6" rx="1.2" />
      <rect x="3" y="11" width="6" height="6" rx="1.2" />
      <rect x="11" y="11" width="6" height="6" rx="1.2" />
    </svg>
  );
}
function IconInbox() {
  return (
    <svg viewBox="0 0 20 20" className={ico} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M3 11l2-7h10l2 7v5H3z" strokeLinejoin="round" />
      <path d="M3 11h4l1 2h4l1-2h4" strokeLinejoin="round" />
    </svg>
  );
}
function IconDoc() {
  return (
    <svg viewBox="0 0 20 20" className={ico} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M5 2.5h7l3 3v12H5z" strokeLinejoin="round" />
      <path d="M8 9h5M8 12h5M8 15h3" strokeLinecap="round" />
    </svg>
  );
}
function IconExternal() {
  return (
    <svg viewBox="0 0 20 20" className={ico} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M11 3h6v6M17 3l-8 8M8 4H4v12h12v-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
