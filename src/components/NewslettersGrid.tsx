"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

type NewsletterItem = {
  name: string;
  tagline: string | null;
  logo: string | null;
  count: number;
};

type SortOption = "most-posts" | "name-asc";

export default function NewslettersGrid({
  items,
}: {
  items: NewsletterItem[];
}) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortOption>("most-posts");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const result = items.filter((item) => {
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        (item.tagline ?? "").toLowerCase().includes(q)
      );
    });

    result.sort((a, b) => {
      if (sort === "name-asc") return a.name.localeCompare(b.name, "ar");
      return b.count - a.count;
    });

    return result;
  }, [items, query, sort]);

  return (
    <div>
      <div className="mb-10 flex flex-wrap items-center gap-4">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="ابحث في الصحف..."
          className="w-full max-w-xs rounded-lg border border-border bg-surface px-3 py-1.5 text-sm outline-none focus:border-accent"
        />

        <div className="flex items-center gap-2">
          <label htmlFor="sort-newsletters" className="text-sm text-muted">
            الترتيب:
          </label>
          <select
            id="sort-newsletters"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="rounded-lg border border-border bg-surface px-3 py-1.5 text-sm outline-none focus:border-accent"
          >
            <option value="most-posts">الأكثر مقالات</option>
            <option value="name-asc">أبجدياً</option>
          </select>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        {filtered.map((newsletter) => (
          <Link
            key={newsletter.name}
            href={`/newsletters/${encodeURIComponent(newsletter.name)}`}
            className="group flex items-center gap-4 rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent"
          >
            <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-background">
              {newsletter.logo ? (
                <Image
                  src={newsletter.logo}
                  alt={newsletter.name}
                  width={56}
                  height={56}
                  className="object-contain p-1"
                />
              ) : (
                <span className="font-serif-heading text-xl text-accent">
                  {newsletter.name.charAt(0)}
                </span>
              )}
            </div>
            <div>
              <h2 className="font-serif-heading text-lg group-hover:text-accent">
                صحيفة {newsletter.name}
              </h2>
              <p className="text-sm text-muted">{newsletter.tagline}</p>
              <p className="mt-1 text-xs text-accent">
                {newsletter.count}{" "}
                {newsletter.count === 1 ? "مقال منشور" : "مقالات منشورة"}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="py-16 text-center text-muted">
          لا توجد صحف مطابقة لبحثك.
        </p>
      )}
    </div>
  );
}
