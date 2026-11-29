import { getAllPosts } from "@/lib/data/posts";
import { getCategories } from "@/lib/data/categories";
import BlogGrid from "@/components/BlogGrid";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "المدونة",
  description:
    "مقالات وتأملات في الدبلوماسية العامة والشأن الوطني والثقافي والإعلامي، من زاوية \"فوق الخط\" ومن صحيفتي الشرق والمدينة.",
  path: "/blog",
});

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const [{ category }, posts, categories] = await Promise.all([
    searchParams,
    getAllPosts(),
    getCategories(),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <header className="mb-14 max-w-2xl">
        <p className="text-sm tracking-wide text-accent">المدونة</p>
        <h1 className="mt-3 font-serif-heading text-4xl md:text-5xl">
          مقالات وتأملات
        </h1>
        <p className="mt-4 text-lg text-muted">
          كتابات في الدبلوماسية العامة والشأن الوطني والثقافي والإعلامي، من
          زاوية &quot;فوق الخط&quot;.
        </p>
      </header>

      <BlogGrid posts={posts} categories={categories} initialCategory={category} />
    </div>
  );
}
