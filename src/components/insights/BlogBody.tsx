import { Fragment } from "react";
import { cx } from "@/components/ui/primitives";
import { inlineSegments, type BlogBlock, type ParsedBlogSection } from "@/lib/blog-markdown";
import { twoTone } from "@/lib/two-tone";

function Inline({ text }: { text: string }) {
  return (
    <>
      {inlineSegments(text).map((s, i) =>
        s.strong ? (
          <strong key={i} className="font-medium text-ink">
            {s.text}
          </strong>
        ) : (
          <Fragment key={i}>{s.text}</Fragment>
        ),
      )}
    </>
  );
}

function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case "h3":
      return <h3>{block.text}</h3>;
    case "ul":
    case "ol": {
      const List = block.type === "ul" ? "ul" : "ol";
      return (
        <List>
          {block.items.map((item, i) => (
            <li key={i}>
              <Inline text={item} />
            </li>
          ))}
        </List>
      );
    }
    case "img":
      return (
        <figure className="my-6 sm:my-8">
          {/* Post images can live on any https host, so next/image remotePatterns cannot be known in advance. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={block.src}
            alt={block.alt}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="max-h-[15rem] w-full rounded-2xl border border-line bg-paper-2 object-cover shadow-[var(--shadow-card)] sm:max-h-[24rem]"
          />
          {block.alt && <figcaption className="mt-3 text-sm text-ink-3">{block.alt}</figcaption>}
        </figure>
      );
    case "callout":
      return (
        <aside className="my-8 border-l-2 border-verdigris bg-verdigris-soft/50 px-5 py-4 text-[0.9375rem] leading-relaxed text-ink">
          <Inline text={block.text} />
        </aside>
      );
    case "table":
      return (
        <div className="my-8 overflow-x-auto rounded-2xl border border-line bg-white shadow-[var(--shadow-card)]">
          <table className="w-full min-w-[28rem] border-collapse text-left text-[0.9375rem] leading-relaxed">
            <thead>
              <tr className="border-b border-line bg-paper-2/70">
                {block.headers.map((h, i) => (
                  <th
                    key={i}
                    scope="col"
                    className="px-4 py-3 font-mono text-[0.6875rem] font-medium uppercase tracking-[0.08em] text-ink-2"
                  >
                    <Inline text={h} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-rule">
              {block.rows.map((row, ri) => (
                <tr key={ri} className="transition-colors hover:bg-paper-2/40">
                  {block.headers.map((_, ci) => (
                    <td
                      key={ci}
                      className={cx("px-4 py-3 align-top text-ink-2", ci === 0 && "font-medium text-ink")}
                    >
                      <Inline text={row[ci] ?? ""} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return (
        <p>
          <Inline text={block.text} />
        </p>
      );
  }
}

/**
 * Renders parsed blog sections. Used by the public article page and by the
 * admin preview so editors see exactly what readers will see.
 */
export function BlogBody({ sections, reveal = true }: { sections: ParsedBlogSection[]; reveal?: boolean }) {
  return (
    <>
      {sections.map((s) => (
        <section key={s.id} data-reveal={reveal ? "" : undefined}>
          <h2 id={s.id} className="scroll-mt-28">
            {twoTone(s.heading)}
          </h2>
          {s.blocks.map((b, i) => (
            <Block key={i} block={b} />
          ))}
        </section>
      ))}
    </>
  );
}
