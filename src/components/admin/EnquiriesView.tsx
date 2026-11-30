"use client";

import { useMemo, useState } from "react";
import { cx } from "@/components/ui/primitives";
import { BTN, ConfirmButton, EmptyState, Panel, SearchInput, Segmented, StatusPill, adminFetch, fmtDate, fmtDateTime } from "./admin-ui";
import type { EnquiryRecord, EnquiryStatus } from "./types";

type Filter = "all" | EnquiryStatus;

const STATUSES: { value: EnquiryStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "reviewed", label: "Reviewed" },
  { value: "archived", label: "Archived" },
];

export function EnquiriesView({
  enquiries,
  setEnquiries,
  selectedId,
  setSelectedId,
  initialFilter,
  notify,
}: {
  enquiries: EnquiryRecord[];
  setEnquiries: (fn: (prev: EnquiryRecord[]) => EnquiryRecord[]) => void;
  selectedId: string | null;
  setSelectedId: (id: string | null) => void;
  initialFilter: Filter;
  notify: (kind: "ok" | "error", text: string) => void;
}) {
  const [filter, setFilter] = useState<Filter>(initialFilter);
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const c = { all: enquiries.length, new: 0, reviewed: 0, archived: 0 };
    for (const e of enquiries) c[e.status]++;
    return c;
  }, [enquiries]);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return enquiries.filter(
      (e) =>
        (filter === "all" || e.status === filter) &&
        (!q || [e.name, e.organization, e.email, e.message, e.source_page].some((f) => f?.toLowerCase().includes(q))),
    );
  }, [enquiries, filter, query]);

  const selected = enquiries.find((e) => e.id === selectedId) ?? null;

  const setStatus = async (id: string, status: EnquiryStatus) => {
    const before = enquiries.find((e) => e.id === id)?.status;
    setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
    const res = await adminFetch(`/api/admin/enquiries/${id}`, { method: "PATCH", body: JSON.stringify({ status }) });
    if (!res.ok) {
      setEnquiries((prev) => prev.map((e) => (e.id === id && before ? { ...e, status: before } : e)));
      notify("error", res.data.error ?? "Could not update the enquiry status.");
    } else {
      notify("ok", `Marked as ${status}.`);
    }
  };

  const remove = async (id: string) => {
    const res = await adminFetch(`/api/admin/enquiries/${id}`, { method: "DELETE" });
    if (!res.ok) {
      notify("error", res.data.error ?? "Could not delete the enquiry.");
      return;
    }
    setEnquiries((prev) => prev.filter((e) => e.id !== id));
    setSelectedId(null);
    notify("ok", "Enquiry deleted.");
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <SearchInput
          id="enquiry-search"
          label="Search enquiries"
          value={query}
          onChange={setQuery}
          placeholder="Search name, organization, email or message"
        />
        <Segmented<Filter>
          label="Filter by status"
          value={filter}
          onChange={setFilter}
          options={[{ value: "all", label: "All", count: counts.all }, ...STATUSES.map((s) => ({ ...s, count: counts[s.value] }))]}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* List */}
        <Panel className={cx("xl:col-span-5", selected && "hidden xl:block")}>
          <p className="border-b border-line px-5 py-3 text-xs text-ink-3" aria-live="polite">
            {shown.length} of {enquiries.length} enquiries
          </p>
          {shown.length === 0 ? (
            <div className="p-5">
              <EmptyState title={enquiries.length ? "No enquiries match" : "No enquiries yet"}>
                {enquiries.length ? "Try another search or status filter." : "Submissions from the contact form will appear here."}
              </EmptyState>
            </div>
          ) : (
            <ul className="max-h-[calc(100dvh-22rem)] divide-y divide-line overflow-y-auto">
              {shown.map((e) => (
                <li key={e.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(e.id)}
                    aria-current={e.id === selectedId ? "true" : undefined}
                    className={cx(
                      "flex w-full items-start gap-3 px-5 py-4 text-left transition-colors hover:bg-paper",
                      e.id === selectedId && "bg-paper shadow-[inset_3px_0_0_var(--color-signal)]",
                    )}
                  >
                    <span className={cx("mt-1.5 size-2 shrink-0 rounded-full", e.status === "new" ? "bg-signal" : "bg-transparent")} aria-hidden="true" />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-baseline justify-between gap-3">
                        <span className={cx("truncate text-sm text-ink", e.status === "new" && "font-semibold")}>{e.name}</span>
                        <span className="shrink-0 font-mono text-[0.6875rem] text-ink-3">{fmtDate(e.created_at)}</span>
                      </span>
                      <span className="mt-0.5 block truncate text-xs text-ink-3">
                        {e.organization} · {e.email}
                        {e.source_page ? ` · ${e.source_page}` : ""}
                      </span>
                      <span className="mt-1.5 line-clamp-1 block text-xs text-ink-2">{e.message}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        {/* Detail */}
        <div className={cx("xl:col-span-7", !selected && "hidden xl:block")}>
          {selected ? (
            <Panel>
              <div className="border-b border-line px-5 py-4 sm:px-6">
                <button type="button" onClick={() => setSelectedId(null)} className={cx(BTN.ghost, "-ml-2 mb-2 xl:hidden")}>
                  ← All enquiries
                </button>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="font-display text-2xl text-ink">{selected.name}</h2>
                    <p className="mt-1 text-sm text-ink-2">
                      {selected.organization}
                      {selected.role ? ` · ${selected.role}` : ""}
                    </p>
                  </div>
                  <StatusPill status={selected.status} />
                </div>
              </div>

              <dl className="grid gap-x-6 gap-y-4 px-5 py-5 text-sm sm:grid-cols-2 sm:px-6">
                {[
                  ["Email", selected.email],
                  ["Country", selected.country],
                  ["Timeline", selected.timeline || "Not given"],
                  ["Received", fmtDateTime(selected.created_at)],
                  ["Source page", selected.source_page || "Not recorded"],
                  ["Consent to respond", selected.consent ? "Given" : "Not given"],
                ].map(([k, v]) => (
                  <div key={k} className="min-w-0">
                    <dt className="text-xs font-medium text-ink-3">{k}</dt>
                    <dd className="mt-0.5 break-words text-ink">
                      {k === "Email" ? (
                        <a href={`mailto:${v}`} className="underline decoration-rule-strong underline-offset-4 hover:text-signal">
                          {v}
                        </a>
                      ) : (
                        v
                      )}
                    </dd>
                  </div>
                ))}
                <div className="sm:col-span-2">
                  <dt className="text-xs font-medium text-ink-3">Areas of interest</dt>
                  <dd className="mt-1.5 flex flex-wrap gap-1.5">
                    {selected.interests.length ? (
                      selected.interests.map((i) => (
                        <span key={i} className="rounded-md bg-paper-2 px-2 py-0.5 text-xs text-ink-2">
                          {i}
                        </span>
                      ))
                    ) : (
                      <span className="text-ink-3">None selected</span>
                    )}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs font-medium text-ink-3">Message</dt>
                  <dd className="mt-1.5 rounded-lg border border-line bg-paper px-4 py-3 leading-relaxed whitespace-pre-wrap text-ink">
                    {selected.message}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-4 sm:px-6">
                <Segmented<EnquiryStatus>
                  label="Set status"
                  value={selected.status}
                  onChange={(s) => s !== selected.status && setStatus(selected.id, s)}
                  options={STATUSES}
                />
                <ConfirmButton onConfirm={() => remove(selected.id)}>Delete</ConfirmButton>
              </div>
            </Panel>
          ) : (
            <EmptyState title="Select an enquiry">Its full details, status controls and delete option appear here.</EmptyState>
          )}
        </div>
      </div>
    </div>
  );
}
