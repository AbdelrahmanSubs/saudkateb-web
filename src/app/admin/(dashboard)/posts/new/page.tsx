import { requireAdmin } from "@/lib/auth";
import { apiGetAuthed } from "@/lib/api-client";
import PostForm from "@/components/admin/PostForm";

export const metadata = { title: "مقال جديد — لوحة التحكم" };

type Option = { id: number; name: string };

export default async function NewPostPage() {
  const token = await requireAdmin();
  const [{ categories }, { newsletters }] = await Promise.all([
    apiGetAuthed<{ categories: Option[] }>("/api/admin/categories", token),
    apiGetAuthed<{ newsletters: Option[] }>("/api/admin/newsletters", token),
  ]);

  return (
    <div>
      <h1 className="mb-6 font-serif-heading text-3xl">مقال جديد</h1>
      <PostForm categories={categories} newsletters={newsletters} />
    </div>
  );
}
