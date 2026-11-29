import { requireAdmin } from "@/lib/auth";
import { apiGetAuthed } from "@/lib/api-client";
import { updateAuthor } from "@/lib/actions/author";
import ImageUploadField from "@/components/admin/ImageUploadField";

export const metadata = { title: "عن الكاتب — لوحة التحكم" };

type AdminAuthor = {
  name: string;
  nameEn: string | null;
  title: string | null;
  bio: string | null;
  longBio: string | null;
  avatar: string | null;
  website: string | null;
} | null;

export default async function AdminAuthorPage() {
  const token = await requireAdmin();
  const { author } = await apiGetAuthed<{ author: AdminAuthor }>(
    "/api/admin/author",
    token,
  );

  const inputClass =
    "w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-accent";

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-serif-heading text-3xl">عن الكاتب</h1>
        <p className="mt-1 text-sm text-muted">
          تُعرض هذه البيانات في الصفحة الرئيسية وصفحة &quot;عن الكاتب&quot;.
        </p>
      </div>

      <form
        action={updateAuthor}
        className="space-y-5 rounded-2xl border border-border bg-surface p-6"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs text-muted">الاسم</label>
            <input name="name" defaultValue={author?.name ?? ""} className={inputClass} />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-muted">
              الاسم بالإنجليزية
            </label>
            <input
              name="nameEn"
              dir="ltr"
              defaultValue={author?.nameEn ?? ""}
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs text-muted">المسمى</label>
            <input name="title" defaultValue={author?.title ?? ""} className={inputClass} />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-muted">الموقع</label>
            <input
              name="website"
              dir="ltr"
              defaultValue={author?.website ?? ""}
              className={inputClass}
            />
          </div>
        </div>

        <ImageUploadField name="avatar" label="الصورة الشخصية" defaultValue={author?.avatar} />

        <div>
          <label className="mb-1.5 block text-xs text-muted">
            نبذة مختصرة (تظهر في الصفحة الرئيسية)
          </label>
          <textarea
            name="bio"
            rows={3}
            defaultValue={author?.bio ?? ""}
            className={inputClass}
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs text-muted">
            السيرة الكاملة (تظهر في صفحة &quot;عن الكاتب&quot;، كل فقرة في سطر
            مستقل)
          </label>
          <textarea
            name="longBio"
            rows={16}
            defaultValue={author?.longBio ?? ""}
            className={inputClass}
          />
        </div>

        <button
          type="submit"
          className="rounded-full bg-accent px-6 py-2.5 text-sm text-white hover:bg-accent-dark"
        >
          حفظ
        </button>
      </form>
    </div>
  );
}
