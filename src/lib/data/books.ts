import { apiGet } from "@/lib/api-client";
import { resolveMediaUrl } from "@/lib/media";

export type BookDTO = {
  slug: string;
  title: string;
  description: string;
  longDescription: string[];
  cover: string | null;
  pdfUrl: string | null;
  publishYear: string | null;
  publisher: string | null;
  pages: number | null;
  language: string | null;
  price: string | null;
  buyUrl: string | null;
  buyUrlIsReal: boolean;
};

function resolveBookMedia(book: BookDTO): BookDTO {
  return {
    ...book,
    cover: book.cover ? resolveMediaUrl(book.cover) : null,
    pdfUrl: book.pdfUrl ? resolveMediaUrl(book.pdfUrl) : null,
  };
}

export async function getBooks(): Promise<BookDTO[]> {
  const { books } = await apiGet<{ books: BookDTO[] }>("/api/books");
  return books.map(resolveBookMedia);
}

export async function getBookBySlug(slug: string): Promise<BookDTO | null> {
  try {
    const book = await apiGet<BookDTO>(`/api/books/${encodeURIComponent(slug)}`);
    return resolveBookMedia(book);
  } catch {
    return null;
  }
}
