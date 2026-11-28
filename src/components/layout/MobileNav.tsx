"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { cx } from "@/components/ui/primitives";
import { isActivePath } from "@/lib/site";

interface Item {
  href: string;
  label: string;
}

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
        className="relative z-50 inline-flex size-11 items-center justify-center rounded-full border border-white/20 text-paper transition-colors hover:border-paper"
      >
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        <svg viewBox="0 0 20 20" className="size-5" aria-hidden="true">
          <path
            d={open ? "M4 4l12 12M16 4 4 16" : "M3 6.5h14M3 13.5h14"}
            stroke="currentColor"
            strokeWidth="1.6"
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
        <nav
          aria-label="Mobile"
          className="mx-auto max-w-3xl pt-6 pr-[max(1.25rem,env(safe-area-inset-right))] pb-[max(2.5rem,env(safe-area-inset-bottom))] pl-[max(1.25rem,env(safe-area-inset-left))] sm:pr-[max(2rem,env(safe-area-inset-right))] sm:pl-[max(2rem,env(safe-area-inset-left))] [@media(max-height:500px)]:pt-2"
        >
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {items.map((item, i) => {
              const active = isActivePath(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => close(false)}
                    aria-current={active ? "page" : undefined}
                    className={cx(
                      "flex items-baseline gap-4 py-5 font-display text-[1.75rem] leading-none tracking-[-0.02em] [@media(max-height:500px)]:py-3.5 [@media(max-height:500px)]:text-2xl",
                      active ? "text-signal-on-ink" : "text-paper",
                    )}
                  >
                    <span className="font-mono text-xs tracking-[0.14em] text-mist-2" aria-hidden="true">
                      0{i + 1}
                    </span>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="mt-8 max-w-sm text-sm leading-relaxed text-mist">
            Advisory, training, audits and certification readiness for organizations in India and the United States.
          </p>
        </nav>
      </div>,
          document.body,
        )}
    </div>
  );
}
