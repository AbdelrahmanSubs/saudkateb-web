import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNewsletters } from "@/lib/data/newsletters";
import { getPostsByNewsletterName } from "@/lib/data/posts";
import NewsletterPostsGrid from "@/components/NewsletterPostsGrid";
import { buildPageMetadata } from "@/lib/seo";

export async function generateStaticParams() {
  const newsletters = await getNewsletters();
  return newsletters.map((n) => ({ name: n.name }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name: rawName } = await params;
  const name = decodeURIComponent(rawName);
  const newsletters = await getNewsletters();
  const newsletter = newsletters.find((n) => n.name === name);
  if (!newsletter) return { title: "النشرة غير موجودة" };

  return buildPageMetadata({
    title: `مقالات صحيفة ${newsletter.name}`,
    description:
      newsletter.tagline ?? `مقالات د. سعود كاتب في صحيفة ${newsletter.name}.`,
    path: `/newsletters/${encodeURIComponent(newsletter.name)}`,
  });
}

export default async function NewsletterPage({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const { name: rawName } = await params;
  const name = decodeURIComponent(rawName);
  const [newsletters, posts] = await Promise.all([
    getNewsletters(),
    getPostsByNewsletterName(name),
  ]);
  const newsletter = newsletters.find((n) => n.name === name);

  if (!newsletter) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <nav className="mb-8 text-sm text-muted">
        <Link href="/" className="hover:text-accent">
          الرئيسية
        </Link>
        <span className="mx-2">/</span>
        <Link href="/newsletters" className="hover:text-accent">
          النشرات
        </Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">{newsletter.name}</span>
      </nav>

      <header className="mb-14 flex items-center gap-4">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-surface">
          {newsletter.logo ? (
            <Image
              src={newsletter.logo}
              alt={newsletter.name}
              width={64}
              height={64}
              className="object-contain p-1"
            />
          ) : (
            <span className="font-serif-heading text-2xl text-accent">
              {newsletter.name.charAt(0)}
            </span>
          )}
        </div>
        <div>
          <p className="text-sm tracking-wide text-accent">صحيفة</p>
          <h1 className="font-serif-heading text-3xl md:text-4xl">
            {newsletter.name}
          </h1>
          <p className="mt-1 text-muted">{newsletter.tagline}</p>
        </div>
      </header>

      <NewsletterPostsGrid posts={posts} />
    </div>
  );
}
