"use client";

import { useState, type ReactNode } from "react";
import { cx } from "@/components/ui/primitives";

/**
 * Small building blocks shared by the admin views. Dates are formatted in UTC
 * so the server-rendered and hydrated markup always match.
 */
const DATE = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const DATETIME = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: "UTC",
});

export const fmtDate = (iso: string | null | undefined) => (iso ? DATE.format(new Date(iso)) : "—");
export const fmtDateTime = (iso: string | null | undefined) => (iso ? `${DATETIME.format(new Date(iso))} UTC` : "—");

/** JSON fetch that always resolves to { ok, data } and never throws. */
export async function adminFetch<T>(url: string, init?: RequestInit): Promise<{ ok: boolean; status: number; data: T & { error?: string } }> {
  try {
    const res = await fetch(url, {
      ...init,
      headers: init?.body ? { "Content-Type": "application/json", ...init.headers } : init?.headers,
    });
    const data = (await res.json().catch(() => ({}))) as T & { error?: string };
    if (res.status === 401) data.error = "Your admin session has expired. Reload the page and sign in again.";
    return { ok: res.ok, status: res.status, data };
  } catch {
    return { ok: false, status: 0, data: { error: "Network error. Check your connection and try again." } as T & { error?: string } };
  }
}

const PILL: Record<string, string> = {
  new: "bg-signal-soft text-signal-deep",
  reviewed: "bg-verdigris-soft text-verdigris",
  archived: "bg-paper-2 text-ink-3",
  published: "bg-verdigris-soft text-verdigris",
  draft: "bg-paper-2 text-ink-2",
};

export function StatusPill({ status }: { status: string }) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[0.6875rem] uppercase tracking-[0.06em]",
        PILL[status] ?? "bg-paper-2 text-ink-3",
      )}
    >
      <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />
      {status}
    </span>
  );
}

export function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string; count?: number }[];
  onChange: (v: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="inline-flex flex-wrap rounded-lg border border-line bg-white p-1">
      {options.map((o) => {
        const on = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(o.value)}
            className={cx(
              "inline-flex min-h-9 items-center gap-2 rounded-md px-3 text-sm transition-colors",
              on ? "bg-night text-paper" : "text-ink-2 hover:bg-paper-2 hover:text-ink",
            )}
          >
            {o.label}
            {o.count !== undefined && (
              <span className={cx("font-mono text-[0.6875rem]", on ? "text-mist" : "text-ink-3")}>{o.count}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export function SearchInput({
  id,
  label,
  value,
  onChange,
  placeholder,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) {
  return (
    <div className="relative min-w-0 flex-1 sm:max-w-sm">
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <svg viewBox="0 0 20 20" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink-3" aria-hidden="true">
        <circle cx="9" cy="9" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M13 13l4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="block min-h-10 w-full rounded-lg border border-line bg-white pr-3 pl-9 text-sm text-ink placeholder:text-ink-3 focus-visible:border-ink"
      />
    </div>
  );
}

/** Two-step destructive action: the first click arms, the second confirms. */
export function ConfirmButton({
  onConfirm,
  children,
  confirmLabel = "Confirm delete",
  className,
}: {
  onConfirm: () => void | Promise<void>;
  children: ReactNode;
  confirmLabel?: string;
  className?: string;
}) {
  const [armed, setArmed] = useState(false);
  const [busy, setBusy] = useState(false);
  if (!armed) {
    return (
      <button type="button" onClick={() => setArmed(true)} className={cx(BTN.danger, className)}>
        {children}
      </button>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5">
      <button
        type="button"
        disabled={busy}
        onClick={async () => {
          setBusy(true);
          await onConfirm();
          setBusy(false);
          setArmed(false);
        }}
        className={cx(BTN.base, "border-signal bg-signal text-paper hover:bg-signal-deep", className)}
      >
        {busy ? "Deleting…" : confirmLabel}
      </button>
      <button type="button" onClick={() => setArmed(false)} className={BTN.ghost}>
        Cancel
      </button>
    </span>
  );
}

export const BTN = {
  base: "inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg border px-3.5 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60",
  get primary() {
    return `${this.base} border-signal bg-signal text-paper hover:bg-signal-deep`;
  },
  get secondary() {
    return `${this.base} border-line bg-white text-ink hover:border-ink`;
  },
  get dark() {
    return `${this.base} border-night bg-night text-paper hover:bg-night-2`;
  },
  get ghost() {
    return `${this.base} border-transparent text-ink-2 hover:bg-paper-2 hover:text-ink`;
  },
  get danger() {
    return `${this.base} border-line bg-white text-ink-2 hover:border-signal hover:text-signal`;
  },
};

export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="rounded-xl border border-dashed border-rule-strong bg-white/60 px-6 py-12 text-center">
      <p className="font-medium text-ink">{title}</p>
      {children && <div className="mt-1.5 text-sm text-ink-3">{children}</div>}
    </div>
  );
}

export function Panel({ title, action, children, className }: { title?: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cx("min-w-0 rounded-xl border border-line bg-white shadow-[0_1px_2px_rgb(7_17_29/0.04)]", className)}>
      {title && (
        <header className="flex items-center justify-between gap-4 border-b border-line px-5 py-3.5">
          <h2 className="text-sm font-semibold text-ink">{title}</h2>
          {action}
        </header>
      )}
      {children}
    </section>
  );
}
