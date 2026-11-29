import { createNewsletter, updateNewsletter } from "@/lib/actions/newsletters";
import ImageUploadField from "@/components/admin/ImageUploadField";

type AdminNewsletter = {
  id: number;
  name: string;
  tagline: string | null;
  logoUrl: string | null;
  _count: { posts: number };
};

export default function NewslettersManager({
  newsletters,
}: {
  newsletters: AdminNewsletter[];
}) {
  return (
    <details className="mb-8 rounded-2xl border border-border bg-surface p-5">
      <summary className="cursor-pointer font-serif-heading text-lg">
        إدارة النشرات والصحف
      </summary>

      <div className="mt-4 space-y-4">
        {newsletters.map((newsletter) => (
          <form
            key={newsletter.id}
            action={updateNewsletter}
            className="space-y-3 rounded-xl border border-border p-4"
          >
            <input type="hidden" name="id" value={newsletter.id} />
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs text-muted">
                  الاسم
                </label>
                <input
                  name="name"
                  defaultValue={newsletter.name}
                  className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-accent"
                />
              </div>
              <ImageUploadField
                name="logoUrl"
                label="شعار النشرة"
                defaultValue={newsletter.logoUrl}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs text-muted">الوصف</label>
              <input
                name="tagline"
                defaultValue={newsletter.tagline ?? ""}
                className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-accent"
              />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted">
                {newsletter._count.posts} مقال
              </span>
              <button
                type="submit"
                className="rounded-full border border-border px-4 py-1.5 text-xs hover:border-accent hover:text-accent"
              >
                حفظ
              </button>
            </div>
          </form>
        ))}
      </div>

      <form
        action={createNewsletter}
        className="mt-5 space-y-3 border-t border-border pt-5"
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            name="name"
            placeholder="اسم النشرة/الصحيفة"
            required
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-accent"
          />
          <ImageUploadField name="logoUrl" label="شعار النشرة (اختياري)" />
        </div>
        <input
          name="tagline"
          placeholder="وصف قصير (اختياري)"
          className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-accent"
        />
        <button
          type="submit"
          className="rounded-full bg-accent px-5 py-2 text-sm text-white hover:bg-accent-dark"
        >
          إضافة نشرة
        </button>
      </form>
    </details>
  );
}
