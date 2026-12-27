import { getAllPosts } from "@/lib/data/posts";
import { getCategories } from "@/lib/data/categories";
import BlogGrid from "@/components/BlogGrid";
import Breadcrumb from "@/components/Breadcrumb";
import SocialLinks from "@/components/SocialLinks";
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
      <Breadcrumb items={[{ label: "المدونة" }]} />
      <header className="mb-14 max-w-2xl">
        <p className="text-sm tracking-wide text-accent">المدونة</p>
        <h1 className="mt-3 font-serif-heading text-4xl md:text-5xl">
          مقالات
        </h1>
        <p className="mt-2 text-sm font-medium text-accent">
          &quot;في الدبلوماسية والإعلام.. وما بينهما من فكر وتأثير&quot;
        </p>
        <p className="mt-4 text-lg text-muted">
          مقالات وتحليلات في الدبلوماسية العامة والقوة الناعمة، والإعلام، و
          &quot;فوق الخط&quot;، والشأن الوطني.
        </p>
        <SocialLinks className="mt-6 flex flex-wrap gap-3" />
      </header>

      <BlogGrid posts={posts} categories={categories} initialCategory={category} />
    </div>
  );
}
