import type { Metadata } from "next";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { BlogArticle } from "@/components/blog/BlogArticle";
import { PageHeader } from "@/components/layout/PageShell";
import { ButtonLink, Container } from "@/components/ui/primitives";
import { firstBlogImage } from "@/lib/blog-markdown";
import { relatedPosts } from "@/lib/blog-related";
import { fetchPublishedBlogBySlug, getPublishedBlogs } from "@/lib/blogs";
import { blogPath } from "@/lib/insight-cards";
import { pageMetadata } from "@/lib/seo";

/**
 * Posts are read from Supabase on every request, so newly published posts and
 * edits from /admin show immediately. Unknown and draft slugs render the
 * not-found page; with Cache Components the shell is sent first, so that 404
 * streams with status 200 plus a noindex tag (same as /insights/[slug]).
 */
export const instant = false;

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  await connection();
  const { slug } = await params;
  const { blog, status } = await fetchPublishedBlogBySlug(slug);
  if (status !== "ok") return { title: "Blog temporarily unavailable", robots: { index: false, follow: false } };
  if (!blog) return {};
  return pageMetadata({
    title: blog.title,
    description: blog.dek,
    path: blogPath(blog.slug),
    type: "article",
    image: firstBlogImage(blog.body_md)?.src,
  });
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  await connection();
  const { slug } = await params;
  const { blog, status } = await fetchPublishedBlogBySlug(slug);

  // A backend outage is not a missing post: say so instead of answering "not found".
  if (status !== "ok") {
    return (
      <>
        <PageHeader
          crumbs={[{ name: "Blog", path: "/blog" }]}
          eyebrow="Blog"
          title={<>This article is <em>temporarily unavailable.</em></>}
          lede="We couldn't load it just now. Please try again in a moment."
        />
        <Container className="flex flex-wrap gap-3 py-14 md:py-20">
          <ButtonLink href={blogPath(slug)}>Try again</ButtonLink>
          <ButtonLink href="/insights" variant="secondary">
            Browse field guides
          </ButtonLink>
        </Container>
      </>
    );
  }

  if (!blog) notFound();
  const more = relatedPosts(blog, await getPublishedBlogs());
  return <BlogArticle blog={blog} more={more} />;
}
