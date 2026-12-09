import Image from "next/image";
import Link from "next/link";
import type { PostListItemDTO } from "@/lib/data/posts";

export default function PostCard({ post }: { post: PostListItemDTO }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block overflow-hidden rounded-2xl border border-border bg-surface p-6 transition-shadow hover:shadow-lg"
    >
      <div className="flex flex-wrap items-center gap-3 text-xs text-accent">
        <span className="rounded-full border border-accent/30 px-3 py-1">
          {post.category ?? "عام"}
        </span>
        {post.source && (
          <span className="flex items-center gap-1.5 text-muted">
            {post.sourceLogo && (
              <span className="relative h-5 w-5 shrink-0 overflow-hidden rounded-full border border-border bg-background">
                <Image
                  src={post.sourceLogo}
                  alt={post.source}
                  fill
                  sizes="20px"
                  className="object-contain p-0.5"
                />
              </span>
            )}
            صحيفة {post.source}
          </span>
        )}
      </div>
      <h2 className="mt-4 font-serif-heading text-xl leading-snug group-hover:text-accent">
        {post.title}
      </h2>
      <p className="mt-2 text-sm text-muted">{post.excerpt}</p>
      <div className="mt-5 flex items-center justify-between text-xs text-muted">
        <time>
          {new Date(post.date).toLocaleDateString("ar-SA-u-ca-gregory", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </time>
        <span>{post.readTime}</span>
      </div>
    </Link>
  );
}
