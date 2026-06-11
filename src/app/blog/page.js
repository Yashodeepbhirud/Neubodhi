import Link from "next/link";
import { blogPosts } from "@/data/blog/posts";
import { PageSeoExtras } from "@/components/seo/PageSeoExtras";

const PAGE_SHELL = "mx-auto w-full max-w-8xl px-4 sm:px-6 md:px-20";

export default function BlogIndexPage() {
  return (
    <main className="w-full bg-[#F7F8FB] pb-16 pt-24 sm:pb-20 sm:pt-28">
      <PageSeoExtras
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ]}
      />
      <div className={PAGE_SHELL}>
        <h1 className="mb-3 font-display text-3xl font-bold text-zinc-900 sm:text-5xl">
          Blog
        </h1>
        <p className="mb-10 max-w-2xl font-body text-base text-neutral-500 sm:mb-12 sm:text-lg">
          Practical perspectives on AI, robotics, and industrial automation from
          NeuBodhi engineers.
        </p>

        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {blogPosts.map((post) => (
            <li key={post.slug}>
              <article className="flex h-full flex-col rounded-2xl border border-[#E8E8F0] bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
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
                <h2 className="mt-3 font-display text-xl font-semibold text-zinc-900 sm:text-2xl">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="hover:text-zinc-600"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 flex-1 font-body text-sm leading-relaxed text-neutral-600 sm:text-base">
                  {post.description}
                </p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-5 inline-flex font-body text-sm font-semibold text-zinc-900 hover:text-zinc-600"
                >
                  Read article →
                </Link>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
