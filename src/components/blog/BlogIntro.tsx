/**
 * Editor-written introduction (blogs.intro) shown between the title block and
 * the article body: what the piece covers and who it is for. Rendered only
 * when an editor has written one; nothing is generated in its place. Used by
 * the public article and the admin preview so both look the same.
 */
export function BlogIntro({ text }: { text: string | null }) {
  const paragraphs = (text ?? "")
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\s+/g, " ").trim())
    .filter(Boolean);
  if (!paragraphs.length) return null;
  return (
    <section
      aria-label="Introduction"
      className="relative mb-12 rounded-2xl border border-line bg-white px-6 py-6 shadow-[var(--shadow-card)] sm:px-8 sm:py-7"
    >
      <span aria-hidden="true" className="absolute inset-y-6 left-0 w-0.5 rounded-full bg-signal sm:inset-y-7" />
      <p className="eyebrow text-signal">About this article</p>
      {paragraphs.map((p, i) => (
        <p key={i} className="mt-3 text-[1.0625rem] leading-relaxed text-ink-2">
          {p}
        </p>
      ))}
    </section>
  );
}
