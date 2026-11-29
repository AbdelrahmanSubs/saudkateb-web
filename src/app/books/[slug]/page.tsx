import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAuthorProfile } from "@/lib/data/author";
import { getBooks, getBookBySlug } from "@/lib/data/books";
import { buildPageMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site-config";

export async function generateStaticParams() {
  const books = await getBooks();
  return books.map((book) => ({ slug: book.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug: rawSlug } = await params;
  const book = await getBookBySlug(decodeURIComponent(rawSlug));
  if (!book) return { title: "الكتاب غير موجود" };

  return buildPageMetadata({
    title: book.title,
    description: book.description,
    path: `/books/${book.slug}`,
    image: book.cover ?? undefined,
  });
}

export default async function BookPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug: rawSlug } = await params;
  const slug = decodeURIComponent(rawSlug);
  const [book, author] = await Promise.all([
    getBookBySlug(slug),
    getAuthorProfile(),
  ]);

  if (!book) {
    notFound();
  }

  const details = [
    { label: "سنة النشر", value: book.publishYear ?? "غير محدد" },
    { label: "دار النشر", value: book.publisher ?? "غير محدد" },
    {
      label: "عدد الصفحات",
      value: book.pages ? `${book.pages} صفحة` : "غير محدد",
    },
    { label: "اللغة", value: book.language ?? "العربية" },
  ];

  const bookUrl = `${SITE_URL}/books/${book.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Book",
        name: book.title,
        description: book.description,
        image: book.cover ?? undefined,
        author: { "@type": "Person", name: author.name, url: author.website },
        datePublished: book.publishYear,
        publisher: book.publisher
          ? { "@type": "Organization", name: book.publisher }
          : undefined,
        numberOfPages: book.pages ?? undefined,
        inLanguage: "ar",
        url: bookUrl,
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
          { "@type": "ListItem", position: 3, name: book.title, item: bookUrl },
        ],
      },
    ],
  };

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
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
        <span className="text-foreground">{book.title}</span>
      </nav>

      <div className="grid gap-12 md:grid-cols-[1fr_1.3fr]">
        <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-border shadow-lg">
          {book.cover ? (
            <Image
              src={book.cover}
              alt={book.title}
              fill
              sizes="(min-width: 768px) 35vw, 90vw"
              className="object-cover"
              priority
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-gradient-to-br from-accent to-accent-dark p-8 text-center text-white">
              <span className="text-xs uppercase tracking-widest text-white/70">
                {author.name}
              </span>
              <span className="font-serif-heading text-2xl leading-snug">
                {book.title}
              </span>
            </div>
          )}
        </div>

        <div>
          <p className="text-sm tracking-wide text-accent">إصدار</p>
          <h1 className="mt-2 font-serif-heading text-3xl leading-snug md:text-4xl">
            {book.title}
          </h1>
          <p className="mt-2 text-muted">{author.name}</p>

          <p className="mt-6 text-lg leading-relaxed text-foreground">
            {book.description}
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4 rounded-2xl border border-border bg-surface p-6 sm:grid-cols-4">
            {details.map((detail) => (
              <div key={detail.label}>
                <p className="text-xs text-muted">{detail.label}</p>
                <p className="mt-1 text-sm">{detail.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <span className="font-serif-heading text-2xl text-accent">
              {book.price ?? "السعر قريباً"}
            </span>
            {book.buyUrlIsReal && book.buyUrl ? (
              <a
                href={book.buyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-accent px-8 py-3 text-sm text-white transition-colors hover:bg-accent-dark"
              >
                اشترِ الآن
              </a>
            ) : (
              <span className="rounded-full border border-border px-8 py-3 text-sm text-muted">
                سيتوفر قريباً
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="mt-16 max-w-3xl space-y-6 text-lg leading-loose text-foreground">
        <h2 className="font-serif-heading text-2xl">نبذة عن الكتاب</h2>
        {book.longDescription.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-12 border-t border-border pt-6">
        <Link href="/blog" className="text-sm text-muted hover:text-accent">
          ← العودة إلى المدونة
        </Link>
      </div>
    </div>
  );
}
