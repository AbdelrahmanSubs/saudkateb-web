import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { apiGetAuthed } from "@/lib/api-client";

export const metadata = { title: "لوحة التحكم" };

type Stats = {
  posts: number;
  books: number;
  videos: number;
  socialLinks: number;
};

export default async function AdminHomePage() {
  const token = await requireAdmin();
  const stats = await apiGetAuthed<Stats>("/api/admin/stats", token);

  const cards = [
    { label: "المقالات", count: stats.posts, href: "/admin/posts" },
    { label: "الكتب", count: stats.books, href: "/admin/books" },
    { label: "الفيديوهات", count: stats.videos, href: "/admin/videos" },
    {
      label: "روابط التواصل",
      count: stats.socialLinks,
      href: "/admin/social-links",
    },
  ];

  return (
    <div>
      <h1 className="font-serif-heading text-3xl">نظرة عامة</h1>
      <p className="mt-2 text-muted">إدارة محتوى الموقع من هنا.</p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent"
          >
            <p className="font-serif-heading text-3xl text-accent">
              {card.count}
            </p>
            <p className="mt-1 text-sm text-muted">{card.label}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
