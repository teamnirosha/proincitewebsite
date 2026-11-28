import { Fragment } from "react";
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
    case "callout":
      return (
        <aside className="my-8 border-l-2 border-verdigris bg-verdigris-soft/50 px-5 py-4 text-[0.9375rem] leading-relaxed text-ink">
          <Inline text={block.text} />
        </aside>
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
