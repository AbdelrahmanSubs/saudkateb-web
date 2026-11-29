import { apiGet } from "@/lib/api-client";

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
  return books;
}

export async function getBookBySlug(slug: string): Promise<BookDTO | null> {
  try {
    return await apiGet<BookDTO>(`/api/books/${encodeURIComponent(slug)}`);
  } catch {
    return null;
  }
}
