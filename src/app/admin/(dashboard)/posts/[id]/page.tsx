import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { apiGetAuthed, ApiError } from "@/lib/api-client";
import PostForm, { type AdminPostRecord } from "@/components/admin/PostForm";

export const metadata = { title: "تعديل مقال — لوحة التحكم" };

type Option = { id: number; name: string };

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: idParam } = await params;
  const token = await requireAdmin();

  const [post, { categories }, { newsletters }] = await Promise.all([
    apiGetAuthed<AdminPostRecord | null>(
      `/api/admin/posts/${idParam}`,
      token,
    ).catch((e) =>
      e instanceof ApiError && e.status === 404 ? null : Promise.reject(e),
    ),
    apiGetAuthed<{ categories: Option[] }>("/api/admin/categories", token),
    apiGetAuthed<{ newsletters: Option[] }>("/api/admin/newsletters", token),
  ]);

  if (!post) {
    notFound();
  }

  return (
    <div>
      <h1 className="mb-6 font-serif-heading text-3xl">تعديل المقال</h1>
      <PostForm categories={categories} newsletters={newsletters} post={post} />
    </div>
  );
}
