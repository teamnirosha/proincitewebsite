import Link from "next/link";
import { BlogBody } from "@/components/insights/BlogBody";
import { PageHeader } from "@/components/layout/PageShell";
import { ArrowIcon, ButtonLink, Container, JsonLd, KindBadge } from "@/components/ui/primitives";
import { standardsMentionedIn } from "@/lib/blog-related";
import { parseBlogMarkdown, type BlogRecord } from "@/lib/blogs";
import { blogToListItem, formatInsightDate } from "@/lib/insight-cards";
import { SITE, absoluteUrl } from "@/lib/site";
import { twoTone } from "@/lib/two-tone";
import { BlogCover } from "./BlogCover";
import { BlogIntro } from "./BlogIntro";

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

/** Article JSON-LD from stored fields only: no invented author, and an image only when the post has one. */
export function blogPostingJsonLd(blog: BlogRecord) {
  const item = blogToListItem(blog);
  const modified = blog.updated_at.slice(0, 10);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.dek,
    datePublished: item.date,
    ...(modified > item.date ? { dateModified: modified } : { dateModified: item.date }),
    inLanguage: "en",
    ...(item.image ? { image: item.image.src.startsWith("/") ? absoluteUrl(item.image.src) : item.image.src } : {}),
    articleSection: blog.category,
    isPartOf: { "@id": `${SITE.url}/#website` },
    mainEntityOfPage: absoluteUrl(item.href),
    publisher: { "@id": `${SITE.url}/#organization` },
  };
}

/**
 * A published post managed in /admin, rendered at /blog/<slug>. The caller has
 * already confirmed the post exists and is published (query filter + RLS).
 */
export function BlogArticle({ blog, more }: { blog: BlogRecord; more: BlogRecord[] }) {
  const sections = parseBlogMarkdown(blog.body_md);
  const item = blogToListItem(blog);
  const published = item.date;
  const modified = blog.updated_at.slice(0, 10);
  const standards = standardsMentionedIn(blog);
  const toc = (
    <ol className="mt-3 space-y-1 border-l border-rule">
      {sections.map((s) => (
        <li key={s.id}>
          <a
            href={`#${s.id}`}
            className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-ink-2 transition-colors hover:border-signal hover:text-ink"
          >
            {s.heading}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <JsonLd data={blogPostingJsonLd(blog)} />
      <PageHeader
        crumbs={[
          { name: "Blog", path: "/blog" },
          { name: blog.title, path: item.href },
        ]}
        eyebrow={`${blog.category} · ${blog.reading_minutes} min read`}
        title={twoTone(blog.title)}
        lede={blog.dek}
        image="headerBlog"
      >
        <p className="mt-8 font-mono text-xs text-mist-2">
          Published <time dateTime={published}>{formatDate(published)}</time>
          {modified > published && (
            <>
              {" "}· Updated <time dateTime={modified}>{formatDate(modified)}</time>
            </>
          )}
        </p>
      </PageHeader>

      <Container className="grid gap-10 pt-4 pb-14 md:gap-14 md:pt-6 md:pb-20 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          <div className="max-w-[68ch]">
            <BlogIntro text={blog.intro} />
          </div>
          {sections.length > 2 && (
            <details className="mb-10 rounded-xl border border-line bg-white px-5 py-4 lg:hidden">
              <summary className="cursor-pointer text-sm font-medium text-ink">In this article</summary>
              {toc}
            </details>
          )}
          <article className="prose-editorial max-w-[68ch] [overflow-wrap:anywhere]">
            <BlogBody sections={sections} />
            <p className="mt-14 border-t border-rule pt-6 text-sm text-ink-3">
              General orientation, not legal or certification advice. Standards, laws and scheme rules are set by their
              owners and change over time; confirm current requirements with the official publisher.
            </p>
          </article>
          <Link href="/blog" className="group mt-10 inline-flex min-h-11 items-center gap-2 text-sm text-ink hover:text-signal">
            <ArrowIcon className="size-4 rotate-180 transition-transform duration-300 group-hover:-translate-x-1" />
            All blog posts
          </Link>
        </div>

        <aside className="space-y-8 lg:col-span-4 lg:col-start-9">
          <div className="lg:sticky lg:top-28">
            {sections.length > 0 && (
              <nav aria-labelledby="toc" className="mb-10 hidden lg:block">
                <h2 id="toc" className="eyebrow text-ink">
                  In this article
                </h2>
                {toc}
              </nav>
            )}
            {standards.length > 0 && (
              <nav aria-labelledby="standards-in-article" className="mb-10">
                <h2 id="standards-in-article" className="eyebrow text-ink">
                  Standards in this article
                </h2>
                <ul className="mt-3 divide-y divide-rule border-y border-rule">
                  {standards.map((e) => (
                    <li key={e.slug}>
                      <Link href={`/standards/${e.slug}`} className="group flex flex-col gap-2 py-4">
                        <span className="font-display text-lg group-hover:text-signal">{e.name}</span>
                        <KindBadge kind={e.kind} className="self-start" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
            <ButtonLink href="/contact">Talk to us about your program</ButtonLink>
          </div>
        </aside>
      </Container>

      {more.length > 0 && (
        <section aria-labelledby="more-posts" className="border-t border-rule bg-paper-2/60">
          <Container className="py-14 md:py-20">
            <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
              <h2 id="more-posts" className="font-display text-title">
                More from the <em>blog</em>
              </h2>
              <ButtonLink href="/blog" variant="secondary">
                View all posts
              </ButtonLink>
            </div>
            <ul data-reveal-stagger className="mt-10 grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
              {more.map(blogToListItem).map((m) => (
                <li key={m.slug}>
                  <article className="card-lift group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[var(--shadow-card)]">
                    <BlogCover item={m} className="aspect-[16/9]" />
                    <div className="flex flex-1 flex-col p-6">
                      <p className="font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-ink-3">
                        <span className="text-signal">{m.category}</span> ·{" "}
                        <time dateTime={m.date}>{formatInsightDate(m.date)}</time>
                      </p>
                      <h3 className="mt-3 font-display text-xl leading-snug text-ink">
                        <Link href={m.href} className="after:absolute after:inset-0 after:rounded-2xl">
                          {twoTone(m.title)}
                        </Link>
                      </h3>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}
    </>
  );
}
