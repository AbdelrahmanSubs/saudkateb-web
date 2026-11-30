import { apiGet } from "@/lib/api-client";
import { resolveMediaUrl } from "@/lib/media";

export type BookDTO = {
  slug: string;
  title: string;
  description: string;
  longDescription: string[];
  cover: string | null;
  publishYear: string | null;
  publisher: string | null;
  pages: number | null;
  language: string | null;
  price: string | null;
  buyUrl: string | null;
  buyUrlIsReal: boolean;
};

export async function getBooks(): Promise<BookDTO[]> {
  const { books } = await apiGet<{ books: BookDTO[] }>("/api/books");
  return books.map((b) => ({ ...b, cover: b.cover ? resolveMediaUrl(b.cover) : null }));
}

export async function getBookBySlug(slug: string): Promise<BookDTO | null> {
  try {
    const book = await apiGet<BookDTO>(`/api/books/${encodeURIComponent(slug)}`);
    return { ...book, cover: book.cover ? resolveMediaUrl(book.cover) : null };
  } catch {
    return null;
  }
}
