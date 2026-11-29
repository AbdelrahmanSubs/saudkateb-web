import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { apiGetAuthed } from "@/lib/api-client";
import { deletePost } from "@/lib/actions/posts";
import CategoriesManager from "@/components/admin/CategoriesManager";
import NewslettersManager from "@/components/admin/NewslettersManager";

export const metadata = { title: "المقالات — لوحة التحكم" };

type AdminPost = {
  id: number;
  title: string;
  status: "PUBLISHED" | "DRAFT";
  publishedAt: string;
  category: { name: string } | null;
  newsletter: { name: string } | null;
};

type AdminCategory = { id: number; name: string; _count: { posts: number } };
type AdminNewsletter = {
  id: number;
  name: string;
  tagline: string | null;
  logoUrl: string | null;
  _count: { posts: number };
};

type SearchParams = {
  q?: string;
  page?: string;
  category?: string;
  newsletter?: string;
  status?: string;
  sort?: string;
  order?: string;
};

function buildQuery(params: SearchParams, overrides: Partial<SearchParams>) {
  const merged = { ...params, ...overrides };
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(merged)) {
    if (value) search.set(key, value);
  }
  return search.toString();
}

export default async function AdminPostsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const token = await requireAdmin();
  const sp = await searchParams;
  const { q, category, newsletter, status, sort, order } = sp;
  const page = Math.max(1, Number(sp.page) || 1);

  const apiParams = new URLSearchParams({ page: String(page) });
  if (q) apiParams.set("q", q);
  if (category) apiParams.set("category", category);
  if (newsletter) apiParams.set("newsletter", newsletter);
  if (status) apiParams.set("status", status);
  if (sort) apiParams.set("sort", sort);
  if (order) apiParams.set("order", order);

  const [{ posts, total, pageSize }, { categories }, { newsletters }] =
    await Promise.all([
      apiGetAuthed<{ posts: AdminPost[]; total: number; pageSize: number }>(
        `/api/admin/posts?${apiParams.toString()}`,
        token,
      ),
      apiGetAuthed<{ categories: AdminCategory[] }>(
        "/api/admin/categories",
        token,
      ),
      apiGetAuthed<{ newsletters: AdminNewsletter[] }>(
        "/api/admin/newsletters",
        token,
      ),
    ]);

  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const selectClass =
    "rounded-lg border border-border bg-surface px-3 py-2 text-sm outline-none focus:border-accent";

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-serif-heading text-3xl">المقالات</h1>
          <p className="mt-1 text-sm text-muted">{total} مقال</p>
        </div>
        <Link
          href="/admin/posts/new"
          className="rounded-full bg-accent px-6 py-2.5 text-sm text-white hover:bg-accent-dark"
        >
          مقال جديد
        </Link>
      </div>

      <CategoriesManager categories={categories} />
      <NewslettersManager newsletters={newsletters} />

      <form
        method="get"
        className="mb-6 flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-surface p-4"
      >
        <input
          type="text"
          name="q"
          defaultValue={q ?? ""}
          placeholder="ابحث بالعنوان..."
          className={`${selectClass} w-full max-w-xs`}
        />

        <select name="category" defaultValue={category ?? ""} className={selectClass}>
          <option value="">كل التصنيفات</option>
          {categories.map((c) => (
            <option key={c.id} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>

        <select
          name="newsletter"
          defaultValue={newsletter ?? ""}
          className={selectClass}
        >
          <option value="">كل النشرات</option>
          {newsletters.map((n) => (
            <option key={n.id} value={n.name}>
              {n.name}
            </option>
          ))}
        </select>

        <select name="status" defaultValue={status ?? ""} className={selectClass}>
          <option value="">كل الحالات</option>
          <option value="PUBLISHED">منشور</option>
          <option value="DRAFT">مسودة</option>
        </select>

        <select name="sort" defaultValue={sort ?? "date"} className={selectClass}>
          <option value="date">ترتيب حسب التاريخ</option>
          <option value="status">ترتيب حسب الحالة</option>
        </select>

        <select name="order" defaultValue={order ?? "desc"} className={selectClass}>
          <option value="desc">تنازلي</option>
          <option value="asc">تصاعدي</option>
        </select>

        <button
          type="submit"
          className="rounded-full bg-foreground px-5 py-2 text-sm text-background hover:bg-accent-dark"
        >
          تطبيق
        </button>
        {(q || category || newsletter || status || sort || order) && (
          <Link
            href="/admin/posts"
            className="text-sm text-muted hover:text-accent"
          >
            إعادة ضبط
          </Link>
        )}
      </form>

      <div className="overflow-x-auto rounded-2xl border border-border bg-surface">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-right text-muted">
              <th className="p-4 font-normal">العنوان</th>
              <th className="p-4 font-normal">التصنيف</th>
              <th className="p-4 font-normal">النشرة</th>
              <th className="p-4 font-normal">الحالة</th>
              <th className="p-4 font-normal">التاريخ</th>
              <th className="p-4 font-normal"></th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post.id} className="border-b border-border last:border-0">
                <td className="max-w-xs truncate p-4">
                  <Link
                    href={`/admin/posts/${post.id}`}
                    className="hover:text-accent"
                  >
                    {post.title}
                  </Link>
                </td>
                <td className="p-4 text-muted">
                  {post.category?.name ?? "—"}
                </td>
                <td className="p-4 text-muted">
                  {post.newsletter?.name ?? "—"}
                </td>
                <td className="p-4">
                  <span
                    className={
                      post.status === "PUBLISHED"
                        ? "text-accent"
                        : "text-muted"
                    }
                  >
                    {post.status === "PUBLISHED" ? "منشور" : "مسودة"}
                  </span>
                </td>
                <td className="p-4 text-muted">
                  {new Date(post.publishedAt).toLocaleDateString(
                    "ar-SA-u-ca-gregory",
                  )}
                </td>
                <td className="p-4 text-left">
                  <div className="flex items-center justify-end gap-3">
                    <Link
                      href={`/admin/posts/${post.id}`}
                      className="text-xs text-muted hover:text-accent"
                    >
                      تعديل
                    </Link>
                    <form action={deletePost}>
                      <input type="hidden" name="id" value={post.id} />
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
            {posts.length === 0 && (
              <tr>
                <td colSpan={6} className="p-8 text-center text-muted">
                  لا توجد مقالات.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="mt-6 flex items-center justify-center gap-4 text-sm">
          {page > 1 && (
            <Link
              href={`/admin/posts?${buildQuery(sp, { page: String(page - 1) })}`}
              className="text-muted hover:text-accent"
            >
              السابق
            </Link>
          )}
          <span className="text-muted">
            صفحة {page} من {totalPages}
          </span>
          {page < totalPages && (
            <Link
              href={`/admin/posts?${buildQuery(sp, { page: String(page + 1) })}`}
              className="text-muted hover:text-accent"
            >
              التالي
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
