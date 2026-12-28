"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { BookDTO } from "@/lib/data/books";

type SortOption = "newest" | "oldest" | "title-asc";
type Availability = "all" | "available" | "soon" | "pdf";

function bookAvailabilityBadge(book: BookDTO): string {
  if (book.pdfUrl) return "PDF مجاني";
  if (book.buyUrlIsReal && book.buyUrl) {
    if (!book.price) return "";
    return book.price.trim() === "0" ? "مجاني" : book.price;
  }
  return "سيتوفر قريباً";
}

export default function BooksGrid({ books }: { books: BookDTO[] }) {
  const [query, setQuery] = useState("");
  const [availability, setAvailability] = useState<Availability>("all");
  const [sort, setSort] = useState<SortOption>("newest");

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    const result = books.filter((book) => {
      if (availability === "available" && !(book.buyUrlIsReal && !book.pdfUrl))
        return false;
      if (availability === "pdf" && !book.pdfUrl) return false;
      if (
        availability === "soon" &&
        (book.buyUrlIsReal || book.pdfUrl)
      )
        return false;
      if (
        q &&
        !book.title.toLowerCase().includes(q) &&
        !book.description.toLowerCase().includes(q)
      )
        return false;
      return true;
    });

    result.sort((a, b) => {
      if (sort === "title-asc") return a.title.localeCompare(b.title, "ar");
      const yearA = Number(a.publishYear) || 0;
      const yearB = Number(b.publishYear) || 0;
      const diff = yearB - yearA;
      return sort === "oldest" ? -diff : diff;
    });

    return result;
  }, [books, query, availability, sort]);

  return (
    <div>
      <div className="mb-10 flex flex-wrap items-center gap-4">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="ابحث في الكتب..."
          className="w-full max-w-xs rounded-lg border border-border bg-surface px-3 py-1.5 text-sm outline-none focus:border-accent"
        />

        <div className="flex items-center gap-2">
          <label htmlFor="availability-filter" className="text-sm text-muted">
            التوفر:
          </label>
          <select
            id="availability-filter"
            value={availability}
            onChange={(e) => setAvailability(e.target.value as Availability)}
            className="rounded-lg border border-border bg-surface px-3 py-1.5 text-sm outline-none focus:border-accent"
          >
            <option value="all">الكل</option>
            <option value="available">متوفر للشراء</option>
            <option value="pdf">PDF مجاني</option>
            <option value="soon">قريباً</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="sort-books" className="text-sm text-muted">
            الترتيب:
          </label>
          <select
            id="sort-books"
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

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filteredBooks.map((book) => (
          <Link
            key={book.slug}
            href={`/books/${book.slug}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-shadow hover:shadow-lg"
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-foreground/5">
              {book.cover ? (
                <Image
                  src={book.cover}
                  alt={book.title}
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 90vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-accent to-accent-dark p-6 text-center text-white">
                  <span className="text-xs uppercase tracking-widest text-white/70">
                    د. سعود كاتب
                  </span>
                  <span className="font-serif-heading text-lg leading-snug">
                    {book.title}
                  </span>
                </div>
              )}
            </div>

            <div className="flex flex-1 flex-col p-6">
              <h2 className="font-serif-heading text-lg leading-snug group-hover:text-accent">
                {book.title}
              </h2>
              <p className="mt-2 flex-1 text-sm text-muted">
                {book.description}
              </p>
              <div className="mt-4 flex items-center justify-between">
                <span className="text-sm text-accent">
                  {bookAvailabilityBadge(book)}
                </span>
                <span className="text-sm text-muted group-hover:text-accent">
                  عرض الكتاب ←
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {filteredBooks.length === 0 && (
        <p className="py-16 text-center text-muted">
          لا توجد كتب مطابقة للبحث أو التصفية الحالية.
        </p>
      )}
    </div>
  );
}
