import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/PageShell";
import { ButtonLink, Container, JsonLd, KindBadge } from "@/components/ui/primitives";
import { ENTRY_BY_SLUG } from "@/content/catalogue";
import { getInsight, INSIGHTS } from "@/content/insights";
import { BlogBody } from "@/components/insights/BlogBody";
import { getPublishedBlogBySlug, getPublishedBlogs, parseBlogMarkdown } from "@/lib/blogs";
import { formatInsightDate } from "@/lib/insight-cards";
import { OG_IMAGE, pageMetadata } from "@/lib/seo";
import { twoTone } from "@/lib/two-tone";
import { SITE, absoluteUrl } from "@/lib/site";

/**
 * Every valid slug is prerendered via generateStaticParams; only unknown slugs
 * render on request (to return a real 404), so blocking is acceptable here.
 * A Suspense-streamed shell would turn unknown slugs into soft 404s (200).
 */
export const instant = false;

export function generateStaticParams() {
  return INSIGHTS.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const insight = getInsight(slug);
  if (insight) {
    return pageMetadata({
      title: insight.shortTitle,
      description: insight.metaDescription,
      path: `/insights/${insight.slug}`,
      type: "article",
    });
  }
  const blog = await getPublishedBlogBySlug(slug);
  if (!blog) return {};
  return pageMetadata({
    title: blog.title,
    description: blog.dek,
    path: `/insights/${blog.slug}`,
    type: "article",
  });
}

const anchor = (h: string) => h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

export default async function InsightPage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const insight = getInsight(slug);

  if (!insight) return <BlogArticle slug={slug} />;

  const related = insight.relatedEntries.map((s) => ENTRY_BY_SLUG[s]).filter(Boolean);
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: insight.title,
    description: insight.metaDescription,
    dateModified: insight.reviewed,
    inLanguage: "en",
    image: absoluteUrl(OG_IMAGE.url),
    articleSection: insight.category,
    about: related.map((e) => ({ "@type": "Thing", name: e.name, url: absoluteUrl(`/standards/${e.slug}`) })),
    isPartOf: { "@id": `${SITE.url}/#website` },
    mainEntityOfPage: absoluteUrl(`/insights/${insight.slug}`),
    publisher: { "@id": `${SITE.url}/#organization` },
    author: { "@id": `${SITE.url}/#organization` },
  };

  return (
    <>
      <JsonLd data={articleLd} />
      <PageHeader
        crumbs={[
          { name: "Insights", path: "/insights" },
          { name: insight.shortTitle, path: `/insights/${insight.slug}` },
        ]}
        eyebrow={`${insight.category} · ${insight.readingMinutes} min read`}
        title={twoTone(insight.title)}
        lede={insight.dek}
        image="headerInsights"
      >
        <p className="mt-8 font-mono text-xs text-mist-2">Last reviewed {formatDate(insight.reviewed)}</p>
      </PageHeader>

      <Container className="grid gap-14 py-14 md:py-20 lg:grid-cols-12">
        <article className="prose-editorial max-w-[68ch] lg:col-span-7">
          {insight.sections.map((s) => (
            <section key={s.heading} data-reveal>
              <h2 id={anchor(s.heading)}>{twoTone(s.heading)}</h2>
              {s.paragraphs.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </section>
          ))}

          <section aria-labelledby="sources" className="mt-16 rounded-2xl border border-line bg-white p-7 shadow-[var(--shadow-card)]" data-reveal>
            <h2 id="sources" className="!mt-0">
              <em>Sources</em>
            </h2>
            <ol className="mt-5 list-decimal space-y-3 pl-5 text-sm text-ink-2">
              {insight.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-ink underline decoration-rule-strong underline-offset-4 hover:text-signal">
                    {s.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>{" "}
                  <span className="font-mono text-xs text-ink-3">— reviewed {formatDate(s.reviewed)}</span>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm text-ink-3">
              This article is general orientation, not legal or certification advice. Scheme rules are set by their owners and
              change over time.
            </p>
          </section>
        </article>

        <aside className="space-y-8 lg:col-span-4 lg:col-start-9">
          <div className="lg:sticky lg:top-28">
            <nav aria-labelledby="toc" className="mb-10 hidden lg:block">
              <h2 id="toc" className="eyebrow text-ink">In this article</h2>
              <ol className="mt-3 space-y-1 border-l border-rule">
                {insight.sections.map((s) => (
                  <li key={s.heading}>
                    <a
                      href={`#${anchor(s.heading)}`}
                      className="-ml-px block border-l-2 border-transparent py-1.5 pl-4 text-sm text-ink-2 transition-colors hover:border-signal hover:text-ink"
                    >
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <h2 className="eyebrow text-ink">Subjects in this article</h2>
            <ul className="mt-3 divide-y divide-rule border-y border-rule">
              {related.map((e) => (
                <li key={e.slug}>
                  <Link href={`/standards/${e.slug}`} className="group flex flex-col gap-2 py-4">
                    <span className="font-display text-lg group-hover:text-signal">{e.name}</span>
                    <KindBadge kind={e.kind} className="self-start" />
                  </Link>
                </li>
              ))}
            </ul>
            <ButtonLink href="/contact" className="mt-8">
              Talk to us about your program
            </ButtonLink>
          </div>
        </aside>
      </Container>
    </>
  );
}

/**
 * A post managed in /admin. Only rows with status = 'published' are returned
 * (query filter + RLS), so drafts and unknown slugs both 404.
 */
async function BlogArticle({ slug }: { slug: string }) {
  const blog = await getPublishedBlogBySlug(slug);
  if (!blog) notFound();
  const sections = parseBlogMarkdown(blog.body_md);
  const published = (blog.published_at ?? blog.created_at).slice(0, 10);
  const modified = blog.updated_at.slice(0, 10);
  const more = (await getPublishedBlogs(4)).filter((b) => b.slug !== blog.slug).slice(0, 3);
  const url = absoluteUrl(`/insights/${blog.slug}`);
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: blog.title,
    description: blog.dek,
    datePublished: published,
    dateModified: modified,
    inLanguage: "en",
    image: absoluteUrl(OG_IMAGE.url),
    articleSection: blog.category,
    isPartOf: { "@id": `${SITE.url}/#website` },
    mainEntityOfPage: url,
    publisher: { "@id": `${SITE.url}/#organization` },
    author: { "@id": `${SITE.url}/#organization` },
  };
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
      <JsonLd data={articleLd} />
      <PageHeader
        crumbs={[
          { name: "Insights", path: "/insights" },
          { name: blog.title, path: `/insights/${blog.slug}` },
        ]}
        eyebrow={`${blog.category} · ${blog.reading_minutes} min read`}
        title={twoTone(blog.title)}
        lede={blog.dek}
        image="headerInsights"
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

      <Container className="grid gap-14 py-14 md:py-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {sections.length > 2 && (
            <details className="mb-10 rounded-xl border border-line bg-white px-5 py-4 lg:hidden">
              <summary className="cursor-pointer text-sm font-medium text-ink">In this article</summary>
              {toc}
            </details>
          )}
          <article className="prose-editorial max-w-[68ch]">
            <BlogBody sections={sections} />
            <p className="mt-14 border-t border-rule pt-6 text-sm text-ink-3">
              General orientation, not legal or certification advice. Standards, laws and scheme rules are set by their
              owners and change over time; confirm current requirements with the official publisher.
            </p>
          </article>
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
            {more.length > 0 && (
              <nav aria-labelledby="more-reading" className="mb-10">
                <h2 id="more-reading" className="eyebrow text-ink">
                  More insights
                </h2>
                <ul className="mt-3 divide-y divide-rule border-y border-rule">
                  {more.map((m) => (
                    <li key={m.id}>
                      <Link href={`/insights/${m.slug}`} className="group block py-4">
                        <span className="font-display text-lg leading-snug group-hover:text-signal">{m.title}</span>
                        <span className="mt-1 block font-mono text-[0.6875rem] uppercase tracking-[0.08em] text-ink-3">
                          {m.category} · {formatInsightDate((m.published_at ?? m.created_at).slice(0, 10))}
                        </span>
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
    </>
  );
}
