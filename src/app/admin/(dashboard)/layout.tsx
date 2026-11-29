import Link from "next/link";
import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth";
import { logoutAction } from "@/lib/actions/auth";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

const navLinks = [
  { href: "/admin", label: "الرئيسية" },
  { href: "/admin/author", label: "عن الكاتب" },
  { href: "/admin/posts", label: "المقالات" },
  { href: "/admin/books", label: "الكتب" },
  { href: "/admin/videos", label: "الفيديوهات" },
  { href: "/admin/social-links", label: "روابط التواصل" },
];

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAdmin();

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-surface">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-8">
            <Link href="/admin" className="font-serif-heading text-lg">
              لوحة التحكم
            </Link>
            <nav className="hidden flex-wrap items-center gap-6 md:flex">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted hover:text-accent"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/" className="text-sm text-muted hover:text-accent">
              عرض الموقع
            </Link>
            <form action={logoutAction}>
              <button
                type="submit"
                className="rounded-full border border-border px-4 py-1.5 text-sm hover:border-accent hover:text-accent"
              >
                تسجيل الخروج
              </button>
            </form>
          </div>
        </div>
        <nav className="flex flex-wrap gap-4 border-t border-border px-6 py-3 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted hover:text-accent"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">{children}</main>
    </div>
  );
}
