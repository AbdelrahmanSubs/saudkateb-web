import Image from "next/image";
import Link from "next/link";
import { getAuthorProfile } from "@/lib/data/author";
import { getLatestPosts, getPostCoverUrl } from "@/lib/data/posts";
import { getCategories } from "@/lib/data/categories";

type BlogSidebarProps = {
  currentSlug?: string;
};

export default async function BlogSidebar({ currentSlug }: BlogSidebarProps) {
  const [author, latestPosts, categories] = await Promise.all([
    getAuthorProfile(),
    getLatestPosts(4, currentSlug),
    getCategories(),
  ]);

  return (
    <aside className="space-y-10">
      {/* Author card */}
      <div className="rounded-2xl border border-border bg-surface p-6 text-center">
        <div className="relative mx-auto h-20 w-20 overflow-hidden rounded-full">
          <Image
            src={author.avatar}
            alt={author.name}
            fill
            sizes="80px"
            className="object-cover"
          />
        </div>
        <h3 className="mt-4 font-serif-heading text-lg">{author.name}</h3>
        <p className="mt-1 text-sm text-muted">{author.title}</p>
        <Link
          href="/contact"
          className="mt-4 inline-block rounded-full border border-foreground px-5 py-2 text-xs hover:border-accent hover:text-accent"
        >
          تواصل معي
        </Link>
      </div>

      {/* Latest posts */}
      <div>
        <h3 className="mb-4 font-serif-heading text-lg">أحدث المقالات</h3>
        <div className="space-y-4">
          {latestPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex items-center gap-3"
            >
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg">
                <Image
                  src={getPostCoverUrl(post)}
                  alt={post.title}
                  fill
                  sizes="64px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div>
                <h4 className="text-sm leading-snug group-hover:text-accent">
                  {post.title}
                </h4>
                <time className="text-xs text-muted">
                  {new Date(post.date).toLocaleDateString(
                    "ar-SA-u-ca-gregory",
                    { year: "numeric", month: "short", day: "numeric" },
                  )}
                </time>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div>
        <h3 className="mb-4 font-serif-heading text-lg">التصنيفات</h3>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <span
              key={category}
              className="rounded-full border border-border px-4 py-1.5 text-xs text-muted"
            >
              {category}
            </span>
          ))}
        </div>
      </div>

      {/* YouTube CTA */}
      <div className="rounded-2xl bg-accent px-6 py-8 text-center text-white">
        <h3 className="font-serif-heading text-lg">تابعني على يوتيوب</h3>
        <p className="mt-2 text-sm text-white/80">
          فيديوهات وحوارات أسبوعية جديدة
        </p>
        <a
          href={author.youtubeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block rounded-full bg-white px-5 py-2 text-xs text-accent-dark"
        >
          {author.youtubeHandle}
        </a>
      </div>
    </aside>
  );
}
