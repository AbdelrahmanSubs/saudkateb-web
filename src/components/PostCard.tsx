import Image from "next/image";
import Link from "next/link";
import { getPostCoverUrl, type PostListItemDTO } from "@/lib/data/posts";

export default function PostCard({ post }: { post: PostListItemDTO }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block overflow-hidden rounded-2xl border border-border bg-surface transition-shadow hover:shadow-lg"
    >
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={getPostCoverUrl(post)}
          alt={post.title}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 90vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        <div className="flex flex-wrap items-center gap-3 text-xs text-accent">
          <span>{post.category ?? "عام"}</span>
          <span className="text-border">·</span>
          <span className="text-muted">{post.readTime}</span>
        </div>
        <h2 className="mt-3 font-serif-heading text-xl leading-snug group-hover:text-accent">
          {post.title}
        </h2>
        <p className="mt-2 text-sm text-muted">{post.excerpt}</p>
        <time className="mt-4 block text-xs text-muted">
          {new Date(post.date).toLocaleDateString("ar-SA-u-ca-gregory", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </time>
      </div>
    </Link>
  );
}
