import { createCategory, updateCategory } from "@/lib/actions/categories";

type AdminCategory = {
  id: number;
  name: string;
  _count: { posts: number };
};

export default function CategoriesManager({
  categories,
}: {
  categories: AdminCategory[];
}) {
  return (
    <details className="mb-8 rounded-2xl border border-border bg-surface p-5">
      <summary className="cursor-pointer font-serif-heading text-lg">
        إدارة التصنيفات
      </summary>

      <div className="mt-4 space-y-3">
        {categories.map((category) => (
          <form
            key={category.id}
            action={updateCategory}
            className="flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <input type="hidden" name="id" value={category.id} />
            <input
              name="name"
              defaultValue={category.name}
              className="flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-accent"
            />
            <span className="whitespace-nowrap text-xs text-muted">
              {category._count.posts} مقال
            </span>
            <button
              type="submit"
              className="rounded-full border border-border px-4 py-1.5 text-xs hover:border-accent hover:text-accent"
            >
              حفظ
            </button>
          </form>
        ))}
      </div>

      <form
        action={createCategory}
        className="mt-5 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row"
      >
        <input
          name="name"
          placeholder="اسم تصنيف جديد"
          required
          className="w-full flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-accent"
        />
        <button
          type="submit"
          className="rounded-full bg-accent px-5 py-2 text-sm text-white hover:bg-accent-dark"
        >
          إضافة تصنيف
        </button>
      </form>
    </details>
  );
}
