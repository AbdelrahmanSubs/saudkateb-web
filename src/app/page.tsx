import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getAuthorProfile } from "@/lib/data/author";
import { getFeaturedPosts } from "@/lib/data/posts";
import { getBooks } from "@/lib/data/books";
import { getVideos } from "@/lib/data/videos";
import NewslettersRow from "@/components/NewslettersRow";
import SocialLinks from "@/components/SocialLinks";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    locale: "ar_SA",
    siteName: "د. سعود كاتب",
    images: ["/images/saud-avatar.jpg"],
  },
};

export default async function Home() {
  const [author, featuredPosts, videos, books] = await Promise.all([
    getAuthorProfile(),
    getFeaturedPosts(3),
    getVideos(),
    getBooks(),
  ]);
  const featuredVideos = videos.slice(0, 3);
  const featuredBooks = books.slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
          <div>
            <p className="mb-4 text-sm tracking-wide text-accent">
              إعلامي . كاتب . دوبلوماسي سعودي
            </p>
            <h1 className="font-serif-heading text-4xl leading-tight md:text-6xl">
              د. سعود كاتب ،كاتب ودبلوماسي سعودي
            </h1>
            <p className="mt-6 max-w-md text-lg text-muted">{author.bio}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/blog"
                className="rounded-full bg-foreground px-7 py-3 text-sm text-background transition-colors hover:bg-accent-dark"
              >
                اقرأ المدونة
              </Link>
              <Link
                href="/videos"
                className="rounded-full border border-foreground px-7 py-3 text-sm transition-colors hover:border-accent hover:text-accent"
              >
                شاهد الفيديوهات
              </Link>
            </div>
            <SocialLinks className="mt-8 flex flex-wrap gap-3" />
          </div>

          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-xl">
            <Image
              src={author.heroImage}
              alt={author.name}
              fill
              priority
              sizes="(min-width: 768px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Featured Blog Posts */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-sm tracking-wide text-accent">أحدث المقالات</p>
            <h2 className="font-serif-heading text-3xl">من المدونة</h2>
          </div>
          <Link
            href="/blog"
            className="hidden text-sm text-muted hover:text-accent md:block"
          >
            ← عرض الكل
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {featuredPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block rounded-2xl border border-border bg-surface p-6 transition-shadow hover:shadow-lg"
            >
              <p className="text-xs text-accent">{post.category ?? "عام"}</p>
              <h3 className="mt-3 font-serif-heading text-xl leading-snug group-hover:text-accent">
                {post.title}
              </h3>
              <p className="mt-2 text-sm text-muted">{post.excerpt}</p>
              <time className="mt-4 block text-xs text-muted">
                {new Date(post.date).toLocaleDateString("ar-SA-u-ca-gregory", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
            </Link>
          ))}
        </div>

        <Link
          href="/blog"
          className="mt-8 block text-center text-sm text-muted hover:text-accent md:hidden"
        >
          ← عرض الكل
        </Link>
      </section>

      {/* Featured Videos */}
      <section className="border-t border-border bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="text-sm tracking-wide text-accent">على يوتيوب</p>
              <h2 className="font-serif-heading text-3xl">أحدث الفيديوهات</h2>
            </div>
            <Link
              href="/videos"
              className="hidden text-sm text-muted hover:text-accent md:block"
            >
              ← عرض الكل
            </Link>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {featuredVideos.map((video, i) => (
              <div key={`${video.id}-${i}`} className="group cursor-pointer">
                <div className="relative mb-4 aspect-video overflow-hidden rounded-xl bg-black">
                  <Image
                    src={video.thumbnail}
                    alt={video.title}
                    fill
                    sizes="(min-width: 768px) 30vw, 90vw"
                    className="object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors group-hover:bg-black/30">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90">
                      <div className="mr-[-2px] h-0 w-0 border-y-8 border-r-[14px] border-y-transparent border-r-foreground" />
                    </div>
                  </div>
                  <span className="absolute bottom-2 left-2 rounded bg-black/80 px-1.5 py-0.5 text-xs text-white">
                    {video.duration}
                  </span>
                </div>
                <h3 className="font-serif-heading text-lg leading-snug">
                  {video.title}
                </h3>
                <p className="mt-1 text-sm text-muted">{video.views}</p>
              </div>
            ))}
          </div>

          <Link
            href="/videos"
            className="mt-8 block text-center text-sm text-muted hover:text-accent md:hidden"
          >
            ← عرض الكل
          </Link>
        </div>
      </section>

      {/* Newsletters */}
      <NewslettersRow />

      {/* Featured Books */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-sm tracking-wide text-accent">أحدث الإصدارات</p>
            <h2 className="font-serif-heading text-3xl">الكتب والمؤلفات</h2>
          </div>
          <Link
            href="/books"
            className="hidden text-sm text-muted hover:text-accent md:block"
          >
            ← عرض الكل
          </Link>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {featuredBooks.map((book) => (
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
                    sizes="(min-width: 768px) 30vw, 90vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-accent to-accent-dark p-6 text-center text-white">
                    <span className="text-xs uppercase tracking-widest text-white/70">
                      {author.name}
                    </span>
                    <span className="font-serif-heading text-lg leading-snug">
                      {book.title}
                    </span>
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-serif-heading text-lg leading-snug group-hover:text-accent">
                  {book.title}
                </h3>
                <p className="mt-2 flex-1 text-sm text-muted">
                  {book.description}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-sm text-accent">{book.price}</span>
                  <span className="text-sm text-muted group-hover:text-accent">
                    عرض الكتاب ←
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <Link
          href="/books"
          className="mt-8 block text-center text-sm text-muted hover:text-accent md:hidden"
        >
          ← عرض الكل
        </Link>
      </section>

      {/* About teaser / CTA */}
      <section className="mx-auto max-w-4xl px-6 py-24 text-center">
        <p className="text-sm tracking-wide text-accent">نبذة عن سعود</p>
        <h2 className="mt-4 font-serif-heading text-3xl md:text-4xl">
          {author.name}
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">
          {author.bio}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/about"
            className="rounded-full border border-foreground px-7 py-3 text-sm transition-colors hover:border-accent hover:text-accent"
          >
            السيرة الكاملة
          </Link>
          <Link
            href="/contact"
            className="rounded-full bg-accent px-8 py-3 text-sm text-white transition-colors hover:bg-accent-dark"
          >
            تواصل معي
          </Link>
        </div>
      </section>
    </div>
  );
}
