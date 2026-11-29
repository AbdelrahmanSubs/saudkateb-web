"use client";

import { useActionState } from "react";
import { createPost, updatePost } from "@/lib/actions/posts";
import RichTextEditor from "@/components/admin/RichTextEditor";
import ImageUploadField from "@/components/admin/ImageUploadField";

type Option = { id: number; name: string };

export type AdminPostRecord = {
  id: number;
  slug: string;
  title: string;
  excerpt: string | null;
  contentHtml: string;
  coverImage: string | null;
  readTime: string | null;
  status: string;
  featured: boolean;
  metaTitle: string | null;
  metaDescription: string | null;
  ogImage: string | null;
  categoryId: number | null;
  newsletterId: number | null;
  publishedAt: string | Date;
};

type PostFormProps = {
  categories: Option[];
  newsletters: Option[];
  post?: AdminPostRecord;
};

const inputClass =
  "w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-accent";
const labelClass = "mb-1.5 block text-sm text-muted";

export default function PostForm({
  categories,
  newsletters,
  post,
}: PostFormProps) {
  const action = post ? updatePost : createPost;
  const [state, formAction, pending] = useActionState(action, undefined);

  const publishedAtValue = post
    ? new Date(post.publishedAt).toISOString().slice(0, 16)
    : new Date().toISOString().slice(0, 16);

  return (
    <form action={formAction} className="max-w-3xl space-y-6">
      {post && <input type="hidden" name="id" value={post.id} />}

      {state?.error && (
        <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </p>
      )}

      <div>
        <label className={labelClass} htmlFor="title">
          العنوان
        </label>
        <input
          id="title"
          name="title"
          required
          defaultValue={post?.title}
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
          defaultValue={post?.slug}
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="excerpt">
          مقتطف قصير
        </label>
        <textarea
          id="excerpt"
          name="excerpt"
          rows={3}
          defaultValue={post?.excerpt ?? ""}
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass}>المحتوى</label>
        <RichTextEditor name="contentHtml" defaultValue={post?.contentHtml} />
      </div>

      <ImageUploadField
        name="coverImage"
        label="صورة الغلاف"
        defaultValue={post?.coverImage}
      />

      <div>
        <label className={labelClass} htmlFor="readTime">
          مدة القراءة (مثال: ٥ دقائق)
        </label>
        <input
          id="readTime"
          name="readTime"
          defaultValue={post?.readTime ?? ""}
          className={inputClass}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="categoryId">
            التصنيف
          </label>
          <select
            id="categoryId"
            name="categoryId"
            defaultValue={post?.categoryId ?? ""}
            className={inputClass}
          >
            <option value="">بدون تصنيف</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="newsletterId">
            النشرة / الصحيفة
          </label>
          <select
            id="newsletterId"
            name="newsletterId"
            defaultValue={post?.newsletterId ?? ""}
            className={inputClass}
          >
            <option value="">بدون نشرة</option>
            {newsletters.map((n) => (
              <option key={n.id} value={n.id}>
                {n.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="publishedAt">
            تاريخ النشر
          </label>
          <input
            id="publishedAt"
            name="publishedAt"
            type="datetime-local"
            defaultValue={publishedAtValue}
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
            defaultValue={post?.status ?? "PUBLISHED"}
            className={inputClass}
          >
            <option value="PUBLISHED">منشور</option>
            <option value="DRAFT">مسودة</option>
          </select>
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          name="featured"
          defaultChecked={post?.featured}
        />
        مقال مميز (يظهر أولاً في الصفحة الرئيسية)
      </label>

      <fieldset className="rounded-2xl border border-border p-5">
        <legend className="px-2 text-sm text-accent">تحسين محركات البحث (SEO)</legend>
        <div className="space-y-4">
          <div>
            <label className={labelClass} htmlFor="metaTitle">
              عنوان الميتا
            </label>
            <input
              id="metaTitle"
              name="metaTitle"
              defaultValue={post?.metaTitle ?? ""}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="metaDescription">
              وصف الميتا
            </label>
            <textarea
              id="metaDescription"
              name="metaDescription"
              rows={2}
              defaultValue={post?.metaDescription ?? ""}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="ogImage">
              صورة المشاركة (OG Image)
            </label>
            <input
              id="ogImage"
              name="ogImage"
              dir="ltr"
              defaultValue={post?.ogImage ?? ""}
              className={inputClass}
            />
          </div>
        </div>
      </fieldset>

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-accent px-8 py-3 text-sm text-white hover:bg-accent-dark disabled:opacity-60"
      >
        {pending ? "جارٍ الحفظ..." : post ? "حفظ التعديلات" : "نشر المقال"}
      </button>
    </form>
  );
}
