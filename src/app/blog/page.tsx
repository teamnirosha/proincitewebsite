import { cacheLife, cacheTag } from "next/cache";
import Link from "next/link";
import { Suspense, type ReactNode } from "react";
import { BlogGrid } from "@/components/blog/BlogGrid";
import { PageHeader } from "@/components/layout/PageShell";
import { ButtonLink, Container } from "@/components/ui/primitives";
import { fetchPublishedBlogs } from "@/lib/blogs";
import { blogToListItem } from "@/lib/insight-cards";
import { pageMetadata } from "@/lib/seo";

/** Subject areas the blog covers, mirroring Proincite's service lines. */
const BLOG_TOPICS = [
  { term: "Standards and certification", detail: "Preparing for ISO and similar certifications, and staying certified after the first audit." },
  { term: "Audits and assurance", detail: "Readiness for SOC reports, internal audits and assessments, and evidence that holds up to scrutiny." },
  { term: "Governance, risk and privacy", detail: "Privacy law, AI governance and continuity planning in day-to-day operations." },
  { term: "Training and improvement", detail: "Building team capability and process maturity that improves delivery, not only audit results." },
];

export const metadata = pageMetadata({
  title: "Blog: Compliance, Assurance & Standards",
  description:
    "Articles from the Proincite team on ISO certification, SOC 2 attestation, privacy law, AI governance and process maturity for compliance and security leaders.",
  path: "/blog",
});

/**
 * Published posts from the Supabase `blogs` table (the same table /admin
 * writes to). Cached via `use cache` (`blogs` tag) so /blog loads instantly,
 * and invalidated on publish/edit/delete in /admin.
 */
async function BlogIndex() {
  "use cache";
  cacheTag("blogs");
  const { blogs, status } = await fetchPublishedBlogs();

  if (status !== "ok") {
    cacheLife({ revalidate: 5, expire: 10 });
    return (
      <StateCard
        title="The blog is temporarily unavailable"
        body="We couldn't load posts just now. Please try again in a moment, or browse our field guides in the meantime."
        role="alert"
      >
        <ButtonLink href="/blog">Try again</ButtonLink>
        <ButtonLink href="/insights" variant="secondary">
          Browse field guides
        </ButtonLink>
      </StateCard>
    );
  }

  cacheLife("hours");

  if (blogs.length === 0) {
    return (
      <StateCard
        title="No posts published yet"
        body="New articles from the Proincite team will appear here as soon as they are published. Our source-referenced field guides are available now."
      >
        <ButtonLink href="/insights">Browse field guides</ButtonLink>
      </StateCard>
    );
  }

  return <BlogGrid items={blogs.map(blogToListItem)} />;
}

function StateCard({
  title,
  body,
  role,
  children,
}: {
  title: string;
  body: string;
  role?: "alert";
  children: ReactNode;
}) {
  return (
    <div role={role} className="mx-auto max-w-2xl rounded-3xl border border-dashed border-rule-strong bg-white/60 px-6 py-14 text-center sm:px-12">
      <span aria-hidden="true" className="font-display text-5xl font-light text-signal/70">
        §
      </span>
      <h2 className="mt-4 font-display text-title">{title}</h2>
      <p className="mx-auto mt-4 max-w-lg leading-relaxed text-ink-2">{body}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div>
    </div>
  );
}

/** Mirrors the BlogGrid layout so the page doesn't jump when posts stream in. */
function BlogSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading posts">
      <div className="flex flex-wrap gap-2">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="h-10 w-24 animate-pulse rounded-full bg-paper-3/70" />
        ))}
      </div>
      <div className="mt-8 grid overflow-hidden rounded-3xl bg-night-2 md:grid-cols-12">
        <div className="aspect-[16/10] animate-pulse bg-night-3 md:col-span-7 md:aspect-auto md:min-h-[26rem]" />
        <div className="space-y-4 p-9 md:col-span-5">
          <span className="block h-6 w-32 animate-pulse rounded-full bg-night-3" />
          <span className="block h-9 w-full animate-pulse rounded bg-night-3" />
          <span className="block h-9 w-3/4 animate-pulse rounded bg-night-3" />
          <span className="block h-20 w-full animate-pulse rounded bg-night-3" />
        </div>
      </div>
      <ul className="mt-6 grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <li key={i} className="overflow-hidden rounded-2xl border border-line bg-white">
            <div className="aspect-[16/10] animate-pulse bg-paper-2" />
            <div className="space-y-3 p-7">
              <span className="block h-6 w-full animate-pulse rounded bg-paper-2" />
              <span className="block h-6 w-2/3 animate-pulse rounded bg-paper-2" />
              <span className="block h-16 w-full animate-pulse rounded bg-paper-2" />
            </div>
          </li>
        ))}
      </ul>
      <span className="sr-only" role="status">
        Loading posts…
      </span>
    </div>
  );
}

export default function BlogPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Blog", path: "/blog" }]}
        eyebrow="Blog"
        image="headerBlog"
        title={
          <>
            Perspectives from the people who <em>run the audits.</em>
          </>
        }
        lede="Practical articles from Proincite for compliance leads, CISOs, quality heads and delivery leaders."
      />

      <Container className="pt-4 pb-14 md:pt-8 md:pb-20">
        <section aria-labelledby="blog-intro" className="mb-14 grid gap-8 border-b border-rule pb-12 md:mb-16 lg:grid-cols-12 lg:gap-12" data-reveal>
          <div className="lg:col-span-6">
            <h2 id="blog-intro" className="font-display text-title">
              What you&rsquo;ll find <em>here</em>
            </h2>
            <p className="mt-4 max-w-[60ch] leading-relaxed text-ink-2">
              Each article takes one problem we see in client programs and works through it: what the standard or law
              expects, where teams usually struggle, and the routines that keep a program working between audits. The
              aim is guidance you can act on, not a summary of the requirements text.
            </p>
          </div>
          <dl className="grid gap-x-8 gap-y-5 text-sm sm:grid-cols-2 lg:col-span-6">
            {BLOG_TOPICS.map((t) => (
              <div key={t.term} className="border-l-2 border-signal/60 pl-4">
                <dt className="font-medium text-ink">{t.term}</dt>
                <dd className="mt-1 leading-relaxed text-ink-2">{t.detail}</dd>
              </div>
            ))}
          </dl>
        </section>

        <Suspense fallback={<BlogSkeleton />}>
          <BlogIndex />
        </Suspense>

        <p className="mt-20 max-w-2xl text-sm leading-relaxed text-ink-3">
          Looking for structured, source-referenced reference material? Read our{" "}
          <Link href="/insights" className="text-ink underline decoration-rule-strong underline-offset-4 hover:text-signal">
            field guides
          </Link>
          . Articles are general orientation, not legal or certification advice.
        </p>
      </Container>
    </>
  );
}
