import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleBody from "@/components/blog/ArticleBody";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageSeoExtras } from "@/components/seo/PageSeoExtras";
import { getAllBlogSlugs, getBlogPost } from "@/data/blog/posts";
import { createMetadata } from "@/lib/seo/create-metadata";
import { buildArticleSchema } from "@/lib/seo/json-ld";

const PAGE_SHELL = "mx-auto w-full max-w-8xl px-4 sm:px-6 md:px-20";

export async function generateStaticParams() {
  return getAllBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};

  return createMetadata({
    title: `${post.title} | NeuBodhi Blog`,
    description: post.description,
    path: `/blog/${slug}`,
    keywords: ["NeuBodhi blog", "AI", "robotics", "industrial automation"],
  });
}

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    notFound();
  }

  const articleSchema = {
    "@context": "https://schema.org",
    ...buildArticleSchema({
      title: post.title,
      description: post.description,
      slug: post.slug,
      publishedAt: post.publishedAt,
    }),
  };

  return (
    <main className="w-full bg-[#F7F8FB] pb-16 pt-24 sm:pb-20 sm:pt-28">
      <JsonLd data={articleSchema} />
      <PageSeoExtras
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
      />
      <article className={`${PAGE_SHELL} max-w-3xl`}>
        <Link
          href="/blog"
          className="mb-6 inline-block font-body text-sm text-neutral-500 hover:text-zinc-900"
        >
          ← Back to blog
        </Link>
        <header className="mb-8 border-b border-[#E8E8F0] pb-8">
          <time
            dateTime={post.publishedAt}
            className="font-body text-sm text-neutral-400"
          >
            {new Date(post.publishedAt).toLocaleDateString("en-IN", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
            {" · "}
            {post.readingMinutes} min read
          </time>
          <h1 className="mt-3 font-display text-3xl font-bold text-zinc-900 sm:text-4xl lg:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 font-body text-lg text-neutral-600">
            {post.description}
          </p>
        </header>

        <ArticleBody blocks={post.blocks} />

        {post.cta ? (
          <div className="mt-12 rounded-2xl border border-[#E8E8F0] bg-white p-6">
            <p className="font-body text-base text-neutral-600">
              Want to discuss a similar project with NeuBodhi?
            </p>
            <Link
              href={post.cta.href}
              className="mt-3 inline-flex font-body text-sm font-semibold text-zinc-900 hover:text-zinc-600"
            >
              {post.cta.label} →
            </Link>
          </div>
        ) : null}
      </article>
    </main>
  );
}
