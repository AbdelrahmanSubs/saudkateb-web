"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { AuthorProfile } from "@/lib/data/author";

const navLinks = [
  { href: "/", label: "الرئيسية" },
  { href: "/about", label: "عن الكاتب" },
  { href: "/newsletters", label: "الصحف" },
  { href: "/books", label: "الكتب" },
  { href: "/videos", label: "الفيديوهات" },
  { href: "/contact", label: "تواصل معي" },
];

export default function Header({
  author,
  categories,
}: {
  author: AuthorProfile;
  categories: string[];
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [categoriesOpenMobile, setCategoriesOpenMobile] = useState(false);

  const blogActive = pathname === "/blog" || pathname?.startsWith("/blog/");

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="relative h-10 w-10 overflow-hidden rounded-full">
            <Image
              src={author.avatar}
              alt={author.name}
              fill
              sizes="40px"
              className="object-cover"
            />
          </div>
          <span className="font-serif-heading text-xl tracking-wide">
            {author.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className={`text-sm tracking-wide transition-colors ${
              pathname === "/" ? "text-accent" : "text-muted hover:text-foreground"
            }`}
          >
            الرئيسية
          </Link>

          {/* المدونة with categories dropdown */}
          <div className="group relative">
            <Link
              href="/blog"
              className={`flex items-center gap-1 text-sm tracking-wide transition-colors ${
                blogActive ? "text-accent" : "text-muted hover:text-foreground"
              }`}
            >
              المدونة
              <svg
                viewBox="0 0 20 20"
                className="h-3 w-3 fill-current opacity-70"
              >
                <path d="M5.25 7.5 10 12.25 14.75 7.5z" />
              </svg>
            </Link>

            <div className="invisible absolute right-0 top-full z-50 w-56 rounded-xl border border-border bg-surface py-2 opacity-0 shadow-lg transition-all group-hover:visible group-hover:opacity-100">
              <Link
                href="/blog"
                className="block px-4 py-2 text-sm text-muted hover:bg-background hover:text-accent"
              >
                كل المقالات
              </Link>
              <div className="my-1 border-t border-border" />
              {categories.map((category) => (
                <Link
                  key={category}
                  href={`/blog?category=${encodeURIComponent(category)}`}
                  className="block px-4 py-2 text-sm text-muted hover:bg-background hover:text-accent"
                >
                  {category}
                </Link>
              ))}
            </div>
          </div>

          {navLinks.slice(1).map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm tracking-wide transition-colors ${
                  active ? "text-accent" : "text-muted hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <button
          className="flex flex-col gap-1.5 md:hidden"
          aria-label="فتح القائمة"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="h-0.5 w-6 bg-foreground" />
          <span className="h-0.5 w-6 bg-foreground" />
          <span className="h-0.5 w-4 bg-foreground" />
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-border px-6 pb-4 md:hidden">
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className={`py-2 text-sm ${pathname === "/" ? "text-accent" : "text-muted"}`}
          >
            الرئيسية
          </Link>

          <div className="flex items-center justify-between py-2">
            <Link
              href="/blog"
              onClick={() => setOpen(false)}
              className={`text-sm ${blogActive ? "text-accent" : "text-muted"}`}
            >
              المدونة
            </Link>
            <button
              onClick={() => setCategoriesOpenMobile((v) => !v)}
              aria-label="تصنيفات المدونة"
              className="text-muted"
            >
              <svg
                viewBox="0 0 20 20"
                className={`h-4 w-4 fill-current transition-transform ${
                  categoriesOpenMobile ? "rotate-180" : ""
                }`}
              >
                <path d="M5.25 7.5 10 12.25 14.75 7.5z" />
              </svg>
            </button>
          </div>
          {categoriesOpenMobile && (
            <div className="mb-2 flex flex-col gap-1 border-r border-border pr-4">
              {categories.map((category) => (
                <Link
                  key={category}
                  href={`/blog?category=${encodeURIComponent(category)}`}
                  onClick={() => setOpen(false)}
                  className="py-1.5 text-sm text-muted"
                >
                  {category}
                </Link>
              ))}
            </div>
          )}

          {navLinks.slice(1).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`py-2 text-sm ${
                pathname === link.href ? "text-accent" : "text-muted"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
