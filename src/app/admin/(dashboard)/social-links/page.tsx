import { requireAdmin } from "@/lib/auth";
import { apiGetAuthed } from "@/lib/api-client";
import ImageUploadField from "@/components/admin/ImageUploadField";
import {
  createSocialLink,
  updateSocialLink,
  deleteSocialLink,
} from "@/lib/actions/social-links";

export const metadata = { title: "روابط التواصل — لوحة التحكم" };

type AdminSocialLink = {
  id: number;
  platform: string;
  url: string;
  iconUrl: string | null;
  displayOrder: number;
  isPlaceholder: boolean;
};

export default async function AdminSocialLinksPage() {
  const token = await requireAdmin();
  const { links } = await apiGetAuthed<{ links: AdminSocialLink[] }>(
    "/api/admin/social-links",
    token,
  );

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-serif-heading text-3xl">روابط التواصل الاجتماعي</h1>
        <p className="mt-1 text-sm text-muted">
          الروابط المعلّمة بـ &quot;#&quot; هي روابط تجريبية بانتظار الرابط
          الحقيقي.
        </p>
      </div>

      <div className="space-y-4">
        {links.map((link) => (
          <form
            key={link.id}
            action={updateSocialLink}
            className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4 sm:flex-row sm:items-center"
          >
            <input type="hidden" name="id" value={link.id} />
            <input
              name="platform"
              defaultValue={link.platform}
              dir="ltr"
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-accent sm:w-40"
            />
            <input
              name="url"
              defaultValue={link.url}
              dir="ltr"
              className="w-full flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-accent"
            />
            <input
              name="displayOrder"
              type="number"
              defaultValue={link.displayOrder}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-accent sm:w-20"
            />
            <div className="w-full sm:w-56">
              <ImageUploadField
                name="iconUrl"
                label="أيقونة مخصصة"
                defaultValue={link.iconUrl}
              />
            </div>
            {link.isPlaceholder && (
              <span className="whitespace-nowrap text-xs text-muted">
                تجريبي
              </span>
            )}
            <div className="flex gap-3">
              <button
                type="submit"
                className="rounded-full border border-border px-4 py-1.5 text-xs hover:border-accent hover:text-accent"
              >
                حفظ
              </button>
              <button
                type="submit"
                formAction={deleteSocialLink}
                className="rounded-full border border-border px-4 py-1.5 text-xs text-red-600 hover:border-red-300"
              >
                حذف
              </button>
            </div>
          </form>
        ))}

        {links.length === 0 && (
          <p className="rounded-2xl border border-border bg-surface p-8 text-center text-muted">
            لا توجد روابط بعد.
          </p>
        )}
      </div>

      <div className="mt-10 rounded-2xl border border-border bg-surface p-5">
        <h2 className="mb-4 font-serif-heading text-lg">إضافة رابط جديد</h2>
        <form
          action={createSocialLink}
          className="flex flex-col gap-3 sm:flex-row sm:items-start"
        >
          <input
            name="platform"
            placeholder="المنصة (مثال: twitter)"
            dir="ltr"
            required
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-accent sm:w-40"
          />
          <input
            name="url"
            placeholder="https://..."
            dir="ltr"
            required
            className="w-full flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-accent"
          />
          <div className="w-full sm:w-56">
            <ImageUploadField name="iconUrl" label="أيقونة مخصصة" />
          </div>
          <button
            type="submit"
            className="rounded-full bg-accent px-5 py-2 text-sm text-white hover:bg-accent-dark sm:mt-0"
          >
            إضافة
          </button>
        </form>
      </div>
    </div>
  );
}
