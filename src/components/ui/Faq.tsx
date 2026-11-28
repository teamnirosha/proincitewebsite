import type { FaqItem } from "@/content/types";

/**
 * Visible FAQ using native <details> for keyboard and screen-reader support.
 * Intentionally no FAQPage schema: Google restricts FAQ rich results, and the
 * content exists for readers, not for markup.
 */
export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <details
          key={item.q}
          className="group rounded-xl border border-line bg-white px-5 transition-[background-color,box-shadow,border-color] duration-300 open:border-ink/25 open:bg-white open:shadow-[var(--shadow-card)] hover:border-ink/25 md:px-7"
        >
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 rounded-xl py-5 text-left [&::-webkit-details-marker]:hidden">
            <span className="flex gap-4">
              <span className="mt-1.5 font-mono text-xs text-signal" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="font-display text-xl leading-snug tracking-[-0.01em] md:text-[1.375rem]">{item.q}</span>
            </span>
            <span
              aria-hidden="true"
              className="mt-1 inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-rule-strong transition-[transform,background-color,color,border-color] duration-300 group-open:rotate-45 group-open:border-ink group-open:bg-ink group-open:text-paper"
            >
              <svg viewBox="0 0 12 12" className="size-3">
                <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </span>
          </summary>
          <p className="faq-answer max-w-3xl pb-6 pl-8 leading-relaxed text-ink-2">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
