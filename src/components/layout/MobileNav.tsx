"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { cx } from "@/components/ui/primitives";
import { CONTACT, isActivePath } from "@/lib/site";

interface Item {
  href: string;
  label: string;
}

const ITEM_HINTS: Record<string, string> = {
  "/": "Overview & capabilities",
  "/services": "Advisory, audits & readiness",
  "/standards": "69 classified subjects & schemes",
  "/latest-updates": "Regulatory alerts & framework news",
  "/insights": "Regulatory alerts & framework news",
  "/blog": "Latest articles & analysis",
  "/about": "Principles & team",
  "/contact": "Direct enquiry & consultations",
};

/**
 * Accessible mobile menu:
 * - disclosure button with aria-expanded / aria-controls
 * - modal panel with focus trap, Escape to close, focus returned to the toggle
 * - background scroll locked while open
 */
export function MobileNav({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  const close = useCallback((restoreFocus = true) => {
    setOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel?.querySelector<HTMLElement>("a, button")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab" || !panel) return;
      // The toggle (now "Close menu") stays in the cycle so it is reachable by Tab.
      const focusables = [
        toggleRef.current,
        ...Array.from(panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")),
      ].filter((el): el is HTMLElement => Boolean(el));
      // The toggle lives in the header and the panel at the end of <body>, so
      // DOM order can't be relied on: move focus explicitly, with wrap-around.
      e.preventDefault();
      const at = focusables.indexOf(document.activeElement as HTMLElement);
      const next = at === -1 ? 0 : (at + (e.shiftKey ? -1 : 1) + focusables.length) % focusables.length;
      focusables[next]?.focus();
    };
    const onResize = () => {
      if (window.matchMedia("(min-width: 1024px)").matches) close(false);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open, close]);

  return (
    <div className="lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="relative z-50 inline-flex size-9 sm:size-11 items-center justify-center rounded-full border border-white/20 text-paper transition-colors hover:border-paper"
      >
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        <svg viewBox="0 0 20 20" className="size-4 sm:size-5" aria-hidden="true">
          <path
            d={open ? "M4 4l12 12M16 4 4 16" : "M3 5h14M3 10h14M3 15h14"}
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </button>

      {/* Portalled to <body>: the header's content row uses a transform when
          scrolled, which would otherwise become the containing block for this
          position:fixed panel. Rendered only while open (client-side), so there
          is nothing to hydrate. */}
      {open &&
        createPortal(
      <div
        ref={panelRef}
        id={panelId}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className="surface-night on-ink fixed inset-x-0 top-[4.75rem] bottom-0 z-40 overflow-y-auto overscroll-contain border-t border-white/10 text-paper lg:hidden"
      >
        <div
          className="bg-register-night pointer-events-none absolute inset-0 opacity-40"
          aria-hidden="true"
        />
        <nav
          aria-label="Mobile"
          className="relative mx-auto max-w-lg px-4 pt-3.5 pb-[max(2rem,env(safe-area-inset-bottom))] sm:px-6 sm:pt-5"
        >
          <ul className="space-y-1">
            {items.map((item, i) => {
              const active = isActivePath(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => close(false)}
                    aria-current={active ? "page" : undefined}
                    className={cx(
                      "group flex items-center justify-between rounded-xl px-3.5 py-2.5 transition-colors duration-150 sm:py-3",
                      active
                        ? "border border-white/15 bg-white/[0.08] text-signal-on-ink shadow-[0_2px_12px_rgba(0,0,0,0.25)]"
                        : "text-paper hover:bg-white/5 active:bg-white/10",
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={cx(
                          "font-mono text-[0.6875rem] tracking-[0.1em]",
                          active ? "text-signal-on-ink" : "text-mist-2",
                        )}
                        aria-hidden="true"
                      >
                        0{i + 1}
                      </span>
                      <div>
                        <p
                          className={cx(
                            "font-display text-lg font-light leading-tight sm:text-xl",
                            active ? "text-signal-on-ink" : "text-paper",
                          )}
                        >
                          {item.label}
                        </p>
                        {ITEM_HINTS[item.href] && (
                          <p className="mt-0.5 text-[0.6875rem] leading-tight text-mist-2">
                            {ITEM_HINTS[item.href]}
                          </p>
                        )}
                      </div>
                    </div>
                    <span
                      className={cx(
                        "flex size-6 items-center justify-center rounded-full border text-[0.6875rem] transition-transform duration-200 group-active:translate-x-0.5 sm:size-7",
                        active
                          ? "border-signal-on-ink/40 bg-signal-on-ink/10 text-signal-on-ink"
                          : "border-white/10 text-mist-2 group-hover:border-white/25 group-hover:text-paper",
                      )}
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Quick contact strip */}
          <div className="mt-5 border-t border-white/10 pt-4">
            <div className="flex items-center justify-between gap-3">
              <p className="eyebrow text-[0.6875rem] text-signal-on-ink">Direct contact</p>
              <span className="font-mono text-[0.625rem] text-mist-2">India · US</span>
            </div>
            <div className="mt-2.5 grid grid-cols-2 gap-2.5">
              <a
                href={CONTACT.telHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-medium text-paper transition-colors hover:border-white/30 hover:bg-white/10 active:scale-[0.98]"
              >
                <span aria-hidden="true">📞</span>
                <span>{CONTACT.phoneDisplay}</span>
              </a>
              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#25D366]/30 bg-[#25D366]/10 px-3 py-2 text-xs font-medium text-[#25D366] transition-colors hover:bg-[#25D366]/20 active:scale-[0.98]"
              >
                <span aria-hidden="true">💬</span>
                <span>WhatsApp</span>
              </a>
            </div>
            <p className="mt-3.5 text-center text-[0.6875rem] leading-relaxed text-mist-2/80">
              Advisory, training, audits &amp; readiness for India and the United States.
            </p>
          </div>
        </nav>
      </div>,
          document.body,
        )}
    </div>
  );
}
