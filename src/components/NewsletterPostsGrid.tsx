"use client";

import { useMemo, useState } from "react";
import type { PostListItemDTO } from "@/lib/data/posts";
import PostCard from "@/components/PostCard";

type SortOption = "newest" | "oldest" | "title-asc";

const PAGE_SIZE = 12;

export default function NewsletterPostsGrid({
  posts,
}: {
  posts: PostListItemDTO[];
}) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activeYear, setActiveYear] = useState<string | null>(null);
  const [sort, setSort] = useState<SortOption>("newest");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const categories = useMemo(() => {
    const set = new Set(
      posts.map((p) => p.category).filter((c): c is string => Boolean(c)),
    );
    return Array.from(set).sort((a, b) => a.localeCompare(b, "ar"));
  }, [posts]);

  const years = useMemo(() => {
    const set = new Set(posts.map((p) => new Date(p.date).getFullYear()));
    return Array.from(set).sort((a, b) => b - a);
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const result = posts.filter((post) => {
      if (activeCategory && post.category !== activeCategory) return false;
      if (
        activeYear &&
        String(new Date(post.date).getFullYear()) !== activeYear
      )
        return false;
      if (
        q &&
        !post.title.toLowerCase().includes(q) &&
        !post.excerpt.toLowerCase().includes(q)
      )
        return false;
      return true;
    });

    result.sort((a, b) => {
      if (sort === "title-asc") return a.title.localeCompare(b.title, "ar");
      const diff = new Date(b.date).getTime() - new Date(a.date).getTime();
      return sort === "oldest" ? -diff : diff;
    });

    return result;
  }, [posts, activeCategory, activeYear, query, sort]);

  const visiblePosts = filteredPosts.slice(0, visibleCount);

  function selectCategory(category: string | null) {
    setActiveCategory(category);
    setVisibleCount(PAGE_SIZE);
  }

  function selectYear(year: string | null) {
    setActiveYear(year);
    setVisibleCount(PAGE_SIZE);
  }

  return (
    <div>
      {categories.length > 0 && (
        <div className="mb-6 flex flex-wrap gap-3">
          <button
            onClick={() => selectCategory(null)}
            className={`rounded-full border px-5 py-2 text-sm transition-colors ${
              activeCategory === null
                ? "border-accent bg-accent text-white"
                : "border-border text-muted hover:border-accent hover:text-accent"
            }`}
          >
            الكل
          </button>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => selectCategory(category)}
              className={`rounded-full border px-5 py-2 text-sm transition-colors ${
                activeCategory === category
                  ? "border-accent bg-accent text-white"
                  : "border-border text-muted hover:border-accent hover:text-accent"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      )}

      <div className="mb-10 flex flex-wrap items-center gap-4">
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setVisibleCount(PAGE_SIZE);
          }}
          placeholder="ابحث في المقالات..."
          className="w-full max-w-xs rounded-lg border border-border bg-surface px-3 py-1.5 text-sm outline-none focus:border-accent"
        />

        <div className="flex items-center gap-2">
          <label htmlFor="year-filter" className="text-sm text-muted">
            السنة:
          </label>
          <select
            id="year-filter"
            value={activeYear ?? ""}
            onChange={(e) => selectYear(e.target.value || null)}
            className="rounded-lg border border-border bg-surface px-3 py-1.5 text-sm outline-none focus:border-accent"
          >
            <option value="">كل السنوات</option>
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="sort-posts" className="text-sm text-muted">
            الترتيب:
          </label>
          <select
            id="sort-posts"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="rounded-lg border border-border bg-surface px-3 py-1.5 text-sm outline-none focus:border-accent"
          >
            <option value="newest">الأحدث</option>
            <option value="oldest">الأقدم</option>
            <option value="title-asc">أبجدياً</option>
          </select>
        </div>
      </div>

      <p className="mb-6 text-sm text-muted">{filteredPosts.length} مقال</p>

      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        {visiblePosts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <p className="py-16 text-center text-muted">
          لا توجد مقالات مطابقة للبحث أو التصفية الحالية.
        </p>
      )}

      {visibleCount < filteredPosts.length && (
        <div className="mt-10 text-center">
          <button
            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
            className="rounded-full border border-foreground px-7 py-3 text-sm transition-colors hover:border-accent hover:text-accent"
          >
            تحميل المزيد ({filteredPosts.length - visibleCount} متبقٍ)
          </button>
        </div>
      )}
    </div>
  );
}
