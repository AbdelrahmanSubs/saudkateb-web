import { getBooks } from "@/lib/data/books";
import BooksGrid from "@/components/BooksGrid";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "الكتب والمؤلفات",
  description: "مؤلفات وإصدارات د. سعود كاتب — الدبلوماسية العامة، الإعلام، والأدب.",
  path: "/books",
});

export default async function BooksPage() {
  const books = await getBooks();

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <header className="mb-14 max-w-2xl">
        <p className="text-sm tracking-wide text-accent">المؤلفات</p>
        <h1 className="mt-3 font-serif-heading text-4xl md:text-5xl">
          الكتب والمؤلفات
        </h1>
        <p className="mt-4 text-lg text-muted">
          إصدارات د. سعود كاتب في الدبلوماسية العامة والإعلام والأدب.
        </p>
      </header>

      <BooksGrid books={books} />
    </div>
  );
}
