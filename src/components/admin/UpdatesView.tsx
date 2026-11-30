"use client";

import { useMemo, useState } from "react";
import type { UpdateRecord } from "./types";
import { twoTone } from "@/lib/two-tone";
import { cx } from "@/components/ui/primitives";

interface UpdatesViewProps {
  updates: UpdateRecord[];
  onRefresh: () => Promise<void>;
}

const CATEGORY_OPTIONS = [
  { value: "cmmi", label: "Process Maturity & CMMI" },
  { value: "ai-governance", label: "AI Governance" },
  { value: "privacy", label: "Privacy & DPDP" },
  { value: "cybersecurity", label: "Cybersecurity & Banking" },
  { value: "iso", label: "ISO Standards" },
];

export function UpdatesView({ updates, onRefresh }: UpdatesViewProps) {
  const [filter, setFilter] = useState<"all" | "draft" | "published">("all");
  const [editing, setEditing] = useState<UpdateRecord | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  // Form states for editor
  const [formTitle, setFormTitle] = useState("");
  const [formIssuer, setFormIssuer] = useState("");
  const [formCategory, setFormCategory] = useState("cmmi");
  const [formDeadline, setFormDeadline] = useState("");
  const [formSummary, setFormSummary] = useState("");
  const [formAffected, setFormAffected] = useState("");
  const [formKeyChanges, setFormKeyChanges] = useState("");
  const [formActionRequired, setFormActionRequired] = useState("");
  const [formOfficialUrl, setFormOfficialUrl] = useState("");
  const [formPublished, setFormPublished] = useState(false);

  const draftCount = useMemo(() => updates.filter((u) => !u.published).length, [updates]);
  const publishedCount = useMemo(() => updates.filter((u) => u.published).length, [updates]);

  const filteredUpdates = useMemo(() => {
    if (filter === "draft") return updates.filter((u) => !u.published);
    if (filter === "published") return updates.filter((u) => u.published);
    return updates;
  }, [updates, filter]);

  function startEdit(record: UpdateRecord) {
    setIsNew(false);
    setEditing(record);
    setActionError(null);
    setFormTitle(record.title);
    setFormIssuer(record.issuer);
    setFormCategory(record.category);
    setFormDeadline(record.effective_deadline || "");
    setFormSummary(record.summary);
    setFormAffected(record.affected_entities.join("\n"));
    setFormKeyChanges(record.key_changes.join("\n"));
    setFormActionRequired(record.action_required.join("\n"));
    setFormOfficialUrl(record.official_source_url || "");
    setFormPublished(record.published);
  }

  function startNew() {
    setIsNew(true);
    setEditing({
      id: "new",
      slug: "",
      title: "",
      issuer: "",
      category: "cmmi",
      category_label: "Process Maturity & CMMI",
      published_date: new Date().toISOString().split("T")[0],
      effective_deadline: null,
      affected_entities: [],
      summary: "",
      key_changes: [],
      action_required: [],
      official_source_url: null,
      published: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    });
    setActionError(null);
    setFormTitle("");
    setFormIssuer("");
    setFormCategory("cmmi");
    setFormDeadline("");
    setFormSummary("");
    setFormAffected("");
    setFormKeyChanges("");
    setFormActionRequired("");
    setFormOfficialUrl("");
    setFormPublished(false);
  }

  async function handleTogglePublish(record: UpdateRecord, targetPublished: boolean) {
    setSaving(true);
    setActionError(null);
    try {
      const res = await fetch(`/api/admin/updates/${record.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ published: targetPublished }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to update status");
      }
      await onRefresh();
      if (editing?.id === record.id) {
        setEditing((prev) => (prev ? { ...prev, published: targetPublished } : null));
        setFormPublished(targetPublished);
      }
    } catch (err: unknown) {
      setActionError(err instanceof Error ? err.message : "Error saving");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(record: UpdateRecord) {
    if (!window.confirm(`Delete update "${record.title}"?`)) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/updates/${record.id}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to delete");
      }
      if (editing?.id === record.id) setEditing(null);
      await onRefresh();
    } catch (err: unknown) {
      setActionError(err instanceof Error ? err.message : "Error deleting");
    } finally {
      setSaving(false);
    }
  }

  async function handleSave(publishDirectly = false) {
    if (!formTitle.trim() || !formIssuer.trim() || !formSummary.trim()) {
      setActionError("Title, issuer, and summary are required.");
      return;
    }

    setSaving(true);
    setActionError(null);

    const payload = {
      title: formTitle.trim(),
      issuer: formIssuer.trim(),
      category: formCategory,
      category_label: CATEGORY_OPTIONS.find((c) => c.value === formCategory)?.label || "Standards Update",
      effective_deadline: formDeadline.trim() || null,
      summary: formSummary.trim(),
      affected_entities: formAffected
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      key_changes: formKeyChanges
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      action_required: formActionRequired
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      official_source_url: formOfficialUrl.trim() || null,
      published: publishDirectly ? true : formPublished,
    };

    try {
      let res: Response;
      if (isNew) {
        res = await fetch("/api/admin/updates", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } else if (editing) {
        res = await fetch(`/api/admin/updates/${editing.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } else {
        return;
      }

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to save update");
      }

      await onRefresh();
      setEditing(null);
    } catch (err: unknown) {
      setActionError(err instanceof Error ? err.message : "Failed to save");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* Top Banner / Actions */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl text-ink">Regulatory Updates &amp; Radar</h1>
          <p className="mt-1 text-xs text-ink-3">
            Review incoming email-to-draft circulars, verify action plans, and approve them for live publication.
          </p>
        </div>
        <button
          type="button"
          onClick={startNew}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-ink px-4 py-2 text-xs font-semibold text-paper shadow transition-colors hover:bg-signal"
        >
          <span>+</span>
          <span>New Update</span>
        </button>
      </div>

      {/* Automated Pipeline info callout */}
      <div className="rounded-xl border border-signal-on-ink/30 bg-night p-4 text-paper shadow-sm">
        <div className="flex items-start gap-3">
          <span className="text-lg">⚡</span>
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-signal-on-ink">
              Automated Email-to-Draft Pipeline Active
            </p>
            <p className="mt-1 text-xs leading-relaxed text-mist">
              When regulatory circulars or forum news are forwarded to your designated inbox, your workflow parses the content, verifies citations, and saves it here as a <strong className="text-paper">Draft</strong>. Review the draft below and click <em>Approve &amp; Publish</em> to push it live to <code>/latest-updates</code>.
            </p>
          </div>
        </div>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-line pb-3">
        <button
          type="button"
          onClick={() => setFilter("all")}
          className={cx(
            "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
            filter === "all" ? "bg-ink text-paper" : "bg-white text-ink-2 hover:bg-paper-2",
          )}
        >
          All Updates ({updates.length})
        </button>
        <button
          type="button"
          onClick={() => setFilter("draft")}
          className={cx(
            "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
            filter === "draft"
              ? "bg-amber-600 text-white"
              : "bg-amber-50 text-amber-800 hover:bg-amber-100",
          )}
        >
          <span>⚠️ Awaiting Review</span>
          <span className="rounded-full bg-amber-200/60 px-1.5 py-0.2 font-mono text-[0.625rem] text-amber-900">
            {draftCount}
          </span>
        </button>
        <button
          type="button"
          onClick={() => setFilter("published")}
          className={cx(
            "rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
            filter === "published"
              ? "bg-emerald-700 text-white"
              : "bg-emerald-50 text-emerald-800 hover:bg-emerald-100",
          )}
        >
          ● Published Live ({publishedCount})
        </button>
      </div>

      {/* List of Updates */}
      {filteredUpdates.length === 0 ? (
        <div className="rounded-xl border border-dashed border-rule-strong bg-white p-12 text-center">
          <p className="text-sm font-medium text-ink">No updates in this view.</p>
          <p className="mt-1 text-xs text-ink-3">New drafts sent from your workflow will automatically appear here.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredUpdates.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-4 rounded-xl border border-line bg-white p-5 shadow-sm transition-shadow hover:shadow-md md:flex-row md:items-start md:justify-between"
            >
              <div className="flex-1 space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  {item.published ? (
                    <span className="inline-flex items-center rounded-md bg-emerald-50 px-2.5 py-0.5 font-mono text-[0.625rem] font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
                      ● LIVE ON SITE
                    </span>
                  ) : (
                    <span className="inline-flex items-center rounded-md bg-amber-50 px-2.5 py-0.5 font-mono text-[0.625rem] font-semibold text-amber-800 ring-1 ring-inset ring-amber-600/20">
                      ⚠️ DRAFT (AWAITING REVIEW)
                    </span>
                  )}
                  <span className="rounded bg-night px-2 py-0.5 font-mono text-[0.625rem] font-semibold uppercase text-paper">
                    {item.issuer}
                  </span>
                  <span className="font-mono text-xs text-ink-3">
                    {item.published_date}
                  </span>
                </div>

                <h3 className="font-display text-lg font-normal leading-snug text-ink">
                  {twoTone(item.title)}
                </h3>

                <p className="line-clamp-2 text-xs leading-relaxed text-ink-2">
                  {item.summary}
                </p>

                {item.effective_deadline && (
                  <p className="text-xs font-medium text-signal">
                    ⏰ Deadline: {item.effective_deadline}
                  </p>
                )}
              </div>

              {/* Action buttons */}
              <div className="flex shrink-0 items-center gap-2 border-t border-rule pt-3 md:border-none md:pt-0">
                <button
                  type="button"
                  onClick={() => startEdit(item)}
                  className="rounded-lg border border-line bg-paper-2 px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-rule"
                >
                  Edit &amp; Review
                </button>

                {item.published ? (
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => handleTogglePublish(item, false)}
                    className="rounded-lg border border-rule bg-white px-3 py-1.5 text-xs font-medium text-ink-3 transition-colors hover:text-ink"
                  >
                    Unpublish
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={saving}
                    onClick={() => handleTogglePublish(item, true)}
                    className="rounded-lg bg-emerald-700 px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-emerald-800"
                  >
                    Approve &amp; Publish
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => handleDelete(item)}
                  className="rounded-lg p-1.5 text-xs text-ink-3 hover:text-signal"
                  title="Delete"
                >
                  🗑
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Editor Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-night/80 p-4 backdrop-blur-sm">
          <div className="flex max-h-[92vh] w-full max-w-3xl flex-col rounded-2xl border border-white/10 bg-white shadow-2xl">
            {/* Modal header */}
            <div className="flex items-center justify-between border-b border-line px-6 py-4">
              <div>
                <h2 className="font-display text-xl text-ink">
                  {isNew ? "Create Regulatory Update" : "Review & Edit Update"}
                </h2>
                <p className="text-xs text-ink-3">
                  Verify source citations, compliance deadlines, and immediate action steps.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="size-8 rounded-full text-ink-3 hover:bg-paper-2 hover:text-ink"
              >
                ✕
              </button>
            </div>

            {/* Modal body */}
            <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
              {actionError && (
                <div className="rounded-lg bg-rose-50 p-3 text-xs text-rose-800">
                  {actionError}
                </div>
              )}

              {/* Title & Preview */}
              <div>
                <label className="block text-xs font-semibold text-ink">
                  Title (with closing emphasis phrase)
                </label>
                <input
                  type="text"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="e.g. CMMI V4.0: 31 practice areas upgraded for AI operations"
                  className="mt-1 w-full rounded-lg border border-line bg-canvas px-3.5 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                />
                {formTitle && (
                  <p className="mt-1 text-xs text-ink-3">
                    Preview: <span className="font-display font-medium text-ink">{twoTone(formTitle)}</span>
                  </p>
                )}
              </div>

              {/* Grid 2 cols: Issuer & Category */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-ink">Issuing Body / Authority</label>
                  <input
                    type="text"
                    value={formIssuer}
                    onChange={(e) => setFormIssuer(e.target.value)}
                    placeholder="e.g. ISACA, RBI, MeitY, ISO/IEC, SEBI"
                    className="mt-1 w-full rounded-lg border border-line bg-canvas px-3.5 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-ink">Category</label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-line bg-canvas px-3.5 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                  >
                    {CATEGORY_OPTIONS.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Compliance Timeline / Deadline */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-ink">Compliance Timeline / Deadline</label>
                  <input
                    type="text"
                    value={formDeadline}
                    onChange={(e) => setFormDeadline(e.target.value)}
                    placeholder="e.g. Mandatory by 31 March 2027"
                    className="mt-1 w-full rounded-lg border border-line bg-canvas px-3.5 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-ink">Official Source URL</label>
                  <input
                    type="url"
                    value={formOfficialUrl}
                    onChange={(e) => setFormOfficialUrl(e.target.value)}
                    placeholder="https://..."
                    className="mt-1 w-full rounded-lg border border-line bg-canvas px-3.5 py-2 text-sm text-ink focus:border-ink focus:outline-none"
                  />
                </div>
              </div>

              {/* Executive Summary */}
              <div>
                <label className="block text-xs font-semibold text-ink">
                  Executive Summary (2-3 sentences)
                </label>
                <textarea
                  rows={3}
                  value={formSummary}
                  onChange={(e) => setFormSummary(e.target.value)}
                  placeholder="Summarize the core announcement and business impact..."
                  className="mt-1 w-full rounded-lg border border-line bg-canvas p-3 text-xs leading-relaxed text-ink focus:border-ink focus:outline-none"
                />
              </div>

              {/* Affected Entities */}
              <div>
                <label className="block text-xs font-semibold text-ink">
                  Affected Entities / Scope (one per line)
                </label>
                <textarea
                  rows={2}
                  value={formAffected}
                  onChange={(e) => setFormAffected(e.target.value)}
                  placeholder="Software engineering organizations&#10;Defense & critical technology contractors"
                  className="mt-1 w-full rounded-lg border border-line bg-canvas p-3 text-xs font-mono text-ink focus:border-ink focus:outline-none"
                />
              </div>

              {/* Key Changes */}
              <div>
                <label className="block text-xs font-semibold text-ink">
                  Key Regulatory &amp; Model Changes (one bullet per line)
                </label>
                <textarea
                  rows={3}
                  value={formKeyChanges}
                  onChange={(e) => setFormKeyChanges(e.target.value)}
                  placeholder="Specific rule change 1&#10;Specific audit requirement 2"
                  className="mt-1 w-full rounded-lg border border-line bg-canvas p-3 text-xs font-mono text-ink focus:border-ink focus:outline-none"
                />
              </div>

              {/* Action Required */}
              <div>
                <label className="block text-xs font-semibold text-ink">
                  Recommended Immediate Action Plan (one step per line)
                </label>
                <textarea
                  rows={3}
                  value={formActionRequired}
                  onChange={(e) => setFormActionRequired(e.target.value)}
                  placeholder="Benchmark current process assets...&#10;Schedule gap assessment..."
                  className="mt-1 w-full rounded-lg border border-line bg-canvas p-3 text-xs font-mono text-ink focus:border-ink focus:outline-none"
                />
              </div>
            </div>

            {/* Modal footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-paper-2 px-6 py-4">
              <div className="flex items-center gap-2">
                <span className="text-xs text-ink-3">Current status:</span>
                <span
                  className={cx(
                    "rounded px-2 py-0.5 font-mono text-[0.625rem] font-semibold",
                    formPublished ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-900",
                  )}
                >
                  {formPublished ? "LIVE ON SITE" : "DRAFT"}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditing(null)}
                  className="rounded-lg border border-line bg-white px-4 py-2 text-xs font-medium text-ink transition-colors hover:bg-canvas"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSave(false)}
                  className="rounded-lg border border-rule bg-white px-4 py-2 text-xs font-medium text-ink shadow-sm transition-colors hover:bg-canvas"
                >
                  Save as Draft
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleSave(true)}
                  className="rounded-lg bg-emerald-700 px-5 py-2 text-xs font-semibold text-white shadow transition-colors hover:bg-emerald-800"
                >
                  Approve &amp; Publish Live 🚀
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
