import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { apiGetAuthed } from "@/lib/api-client";
import { deleteBook } from "@/lib/actions/books";

export const metadata = { title: "الكتب — لوحة التحكم" };

type AdminBook = {
  id: number;
  title: string;
  publishYear: string | null;
  buyUrlIsReal: boolean;
  status: "PUBLISHED" | "DRAFT";
};

export default async function AdminBooksPage() {
  const token = await requireAdmin();
  const { books } = await apiGetAuthed<{ books: AdminBook[] }>(
    "/api/admin/books",
    token,
  );

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-serif-heading text-3xl">الكتب</h1>
          <p className="mt-1 text-sm text-muted">{books.length} كتاب</p>
        </div>
        <Link
          href="/admin/books/new"
          className="rounded-full bg-accent px-6 py-2.5 text-sm text-white hover:bg-accent-dark"
        >
          كتاب جديد
        </Link>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-border bg-surface">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-right text-muted">
              <th className="p-4 font-normal">العنوان</th>
              <th className="p-4 font-normal">السنة</th>
              <th className="p-4 font-normal">رابط الشراء</th>
              <th className="p-4 font-normal">الحالة</th>
              <th className="p-4 font-normal"></th>
            </tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <tr key={book.id} className="border-b border-border last:border-0">
                <td className="max-w-xs truncate p-4">
                  <Link
                    href={`/admin/books/${book.id}`}
                    className="hover:text-accent"
                  >
                    {book.title}
                  </Link>
                </td>
                <td className="p-4 text-muted">{book.publishYear ?? "—"}</td>
                <td className="p-4">
                  {book.buyUrlIsReal ? (
                    <span className="text-accent">رابط حقيقي</span>
                  ) : (
                    <span className="text-muted">رابط تجريبي</span>
                  )}
                </td>
                <td className="p-4">
                  <span
                    className={
                      book.status === "PUBLISHED" ? "text-accent" : "text-muted"
                    }
                  >
                    {book.status === "PUBLISHED" ? "منشور" : "مسودة"}
                  </span>
                </td>
                <td className="p-4 text-left">
                  <div className="flex items-center justify-end gap-3">
                    <Link
                      href={`/admin/books/${book.id}`}
                      className="text-xs text-muted hover:text-accent"
                    >
                      تعديل
                    </Link>
                    <form action={deleteBook}>
                      <input type="hidden" name="id" value={book.id} />
                      <button
                        type="submit"
                        className="text-xs text-red-600 hover:underline"
                      >
                        حذف
                      </button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
            {books.length === 0 && (
              <tr>
                <td colSpan={5} className="p-8 text-center text-muted">
                  لا توجد كتب.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
