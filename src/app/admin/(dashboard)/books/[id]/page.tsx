import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { apiGetAuthed, ApiError } from "@/lib/api-client";
import BookForm, { type AdminBookRecord } from "@/components/admin/BookForm";

export const metadata = { title: "تعديل كتاب — لوحة التحكم" };

export default async function EditBookPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: idParam } = await params;
  const token = await requireAdmin();

  const book = await apiGetAuthed<AdminBookRecord | null>(
    `/api/admin/books/${idParam}`,
    token,
  ).catch((e) =>
    e instanceof ApiError && e.status === 404 ? null : Promise.reject(e),
  );

  if (!book) {
    notFound();
  }

  return (
    <div>
      <h1 className="mb-6 font-serif-heading text-3xl">تعديل الكتاب</h1>
      <BookForm book={book} />
    </div>
  );
}
