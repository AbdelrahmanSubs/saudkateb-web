"use client";

import { useActionState } from "react";
import { createBook, updateBook } from "@/lib/actions/books";
import ImageUploadField from "@/components/admin/ImageUploadField";
import FileUploadField from "@/components/admin/FileUploadField";

export type AdminBookRecord = {
  id: number;
  slug: string;
  title: string;
  description: string;
  longDescription: unknown;
  cover: string | null;
  pdfUrl: string | null;
  publishYear: string | null;
  publisher: string | null;
  pages: number | null;
  language: string | null;
  price: string | null;
  buyUrl: string | null;
  buyUrlIsReal: boolean;
  status: string;
};

type BookFormProps = {
  book?: AdminBookRecord;
};

const inputClass =
  "w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-accent";
const labelClass = "mb-1.5 block text-sm text-muted";

export default function BookForm({ book }: BookFormProps) {
  const action = book ? updateBook : createBook;
  const [state, formAction, pending] = useActionState(action, undefined);

  const longDescriptionText = Array.isArray(book?.longDescription)
    ? (book.longDescription as string[]).join("\n")
    : "";

  return (
    <form action={formAction} className="max-w-3xl space-y-6">
      {book && <input type="hidden" name="id" value={book.id} />}

      {state?.error && (
        <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </p>
      )}

      <div>
        <label className={labelClass} htmlFor="title">
          عنوان الكتاب
        </label>
        <input
          id="title"
          name="title"
          required
          defaultValue={book?.title}
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="slug">
          الرابط (slug) — اتركه فارغاً لإنشائه تلقائياً من العنوان
        </label>
        <input
          id="slug"
          name="slug"
          dir="ltr"
          defaultValue={book?.slug}
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="description">
          وصف مختصر
        </label>
        <textarea
          id="description"
          name="description"
          required
          rows={3}
          defaultValue={book?.description}
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="longDescription">
          نبذة تفصيلية (كل فقرة في سطر منفصل)
        </label>
        <textarea
          id="longDescription"
          name="longDescription"
          rows={8}
          defaultValue={longDescriptionText}
          className={inputClass}
        />
      </div>

      <ImageUploadField
        name="cover"
        label="صورة الغلاف"
        defaultValue={book?.cover}
      />

      <FileUploadField
        name="pdfUrl"
        label="ملف الكتاب (PDF) — ارفعه فقط إذا كان الكتاب متاحاً للتحميل مجاناً"
        defaultValue={book?.pdfUrl}
      />

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="publishYear">
            سنة النشر
          </label>
          <input
            id="publishYear"
            name="publishYear"
            defaultValue={book?.publishYear ?? ""}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="publisher">
            دار النشر
          </label>
          <input
            id="publisher"
            name="publisher"
            defaultValue={book?.publisher ?? ""}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="pages">
            عدد الصفحات
          </label>
          <input
            id="pages"
            name="pages"
            type="number"
            defaultValue={book?.pages ?? ""}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="language">
            اللغة
          </label>
          <input
            id="language"
            name="language"
            defaultValue={book?.language ?? "العربية"}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="price">
            السعر — يُعرض فقط مع رابط شراء خارجي. اتركه فارغاً لعدم عرض سعر،
            أو اكتب &quot;0&quot; لعرض &quot;مجاني&quot;. يُتجاهل تماماً إذا رفعت
            ملف PDF.
          </label>
          <input
            id="price"
            name="price"
            defaultValue={book?.price ?? ""}
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="status">
            الحالة
          </label>
          <select
            id="status"
            name="status"
            defaultValue={book?.status ?? "PUBLISHED"}
            className={inputClass}
          >
            <option value="PUBLISHED">منشور</option>
            <option value="DRAFT">مسودة</option>
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="buyUrl">
          رابط الشراء (رابط دار النشر) — اتركه فارغاً لعرض زر &quot;سيتوفر
          قريباً&quot; بدلاً من رابط الشراء. يُتجاهل إذا رفعت ملف PDF، إذ
          يظهر عندها زر تحميل الكتاب بدلاً من رابط الشراء.
        </label>
        <input
          id="buyUrl"
          name="buyUrl"
          dir="ltr"
          placeholder="https://..."
          defaultValue={book?.buyUrlIsReal ? (book?.buyUrl ?? "") : ""}
          className={inputClass}
        />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-accent px-8 py-3 text-sm text-white hover:bg-accent-dark disabled:opacity-60"
      >
        {pending ? "جارٍ الحفظ..." : book ? "حفظ التعديلات" : "إضافة الكتاب"}
      </button>
    </form>
  );
}
