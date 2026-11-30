import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAuthorProfile } from "@/lib/data/author";
import {
  getAllPostSlugs,
  getPostBySlug,
  getPostCoverUrl,
  getRelatedPosts,
} from "@/lib/data/posts";
import BlogSidebar from "@/components/BlogSidebar";
import ShareButtons from "@/components/ShareButtons";
import PostCard from "@/components/PostCard";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site-config";

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug: rawSlug } = await params;
  const post = await getPostBySlug(decodeURIComponent(rawSlug));
  if (!post) return { title: "المقال غير موجود" };

  return buildPageMetadata({
    title: post.title,
    description: post.excerpt || post.title,
    path: `/blog/${post.slug}`,
    image: getPostCoverUrl(post),
    type: "article",
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug: rawSlug } = await params;
  const slug = decodeURIComponent(rawSlug);
  const [post, author] = await Promise.all([
    getPostBySlug(slug),
    getAuthorProfile(),
  ]);

  if (!post) {
    notFound();
  }

  const relatedPosts = await getRelatedPosts(post.category, post.slug, 3);
  const shareUrl = `${author.website}/blog/${post.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.excerpt,
        image: [getPostCoverUrl(post)],
        datePublished: post.date,
        dateModified: post.date,
        author: {
          "@type": "Person",
          name: author.name,
          url: author.website,
        },
        publisher: {
          "@type": "Person",
          name: author.name,
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": shareUrl,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "الرئيسية", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "المدونة",
            item: `${SITE_URL}/blog`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: shareUrl,
          },
        ],
      },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <nav className="mb-8 text-sm text-muted">
        <Link href="/" className="hover:text-accent">
          الرئيسية
        </Link>
        <span className="mx-2">/</span>
        <Link href="/blog" className="hover:text-accent">
          المدونة
        </Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">{post.title}</span>
      </nav>

      <div className="grid gap-12 lg:grid-cols-[2fr_1fr]">
        <article>
          <header className="mb-8">
            <div className="flex items-center gap-3 text-xs text-accent">
              <span>{post.category ?? "عام"}</span>
              <span className="text-border">·</span>
              <span className="text-muted">{post.readTime}</span>
            </div>
            <h1 className="mt-3 font-serif-heading text-3xl leading-snug md:text-5xl">
              {post.title}
            </h1>
            <div className="mt-6 flex items-center gap-3">
              <div className="relative h-10 w-10 overflow-hidden rounded-full">
                <Image
                  src={author.avatar}
                  alt={author.name}
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-sm">{author.name}</p>
                <time className="text-xs text-muted">
                  {new Date(post.date).toLocaleDateString(
                    "ar-SA-u-ca-gregory",
                    { year: "numeric", month: "long", day: "numeric" },
                  )}
                </time>
              </div>
            </div>
          </header>

          <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-2xl">
            <Image
              src={getPostCoverUrl(post)}
              alt={post.title}
              fill
              sizes="(min-width: 1024px) 60vw, 90vw"
              className="object-cover"
              priority
            />
          </div>

          <div
            className="prose-content space-y-6 text-lg leading-loose text-foreground [&_a]:text-accent [&_a]:underline [&_p]:mb-2"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Share section */}
          <div className="mt-12 flex flex-col gap-4 rounded-2xl border border-border bg-surface p-6 sm:flex-row sm:items-center sm:justify-between">
            <ShareButtons url={shareUrl} title={post.title} />
          </div>

          {relatedPosts.length > 0 && (
            <div className="mt-16 border-t border-border pt-10">
              <h2 className="mb-6 font-serif-heading text-2xl">
                مقالات ذات صلة
              </h2>
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {relatedPosts.map((related) => (
                  <PostCard key={related.slug} post={related} />
                ))}
              </div>
            </div>
          )}

          <div className="mt-10 flex items-center justify-between border-t border-border pt-6">
            <Link href="/blog" className="text-sm text-muted hover:text-accent">
              ← العودة إلى المدونة
            </Link>
          </div>
        </article>

        <BlogSidebar currentSlug={post.slug} />
      </div>
    </div>
  );
}
