import Image from "next/image";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { apiGetAuthed } from "@/lib/api-client";
import { updateVideo, deleteVideo } from "@/lib/actions/videos";
import SyncYoutubeButton from "@/components/admin/SyncYoutubeButton";

export const metadata = { title: "الفيديوهات — لوحة التحكم" };

type AdminVideo = {
  id: number;
  youtubeId: string;
  title: string;
  thumbnailUrl: string;
  categoryTag: string | null;
  featured: boolean;
  hidden: boolean;
};

export default async function AdminVideosPage() {
  const token = await requireAdmin();
  const { videos } = await apiGetAuthed<{ videos: AdminVideo[] }>(
    "/api/admin/videos",
    token,
  );

  const hasPlaceholders = videos.some((v) =>
    v.youtubeId.startsWith("placeholder-"),
  );

  return (
    <div>
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-serif-heading text-3xl">الفيديوهات</h1>
          <p className="mt-1 text-sm text-muted">{videos.length} فيديو</p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/admin/videos/new"
            className="rounded-full border border-border px-4 py-2 text-xs hover:border-accent hover:text-accent"
          >
            إضافة فيديو
          </Link>
          <SyncYoutubeButton />
        </div>
      </div>

      {hasPlaceholders && (
        <p className="mb-6 rounded-lg bg-accent/10 px-4 py-3 text-sm text-accent-dark">
          بعض الفيديوهات الظاهرة هنا هي فيديوهات تجريبية مؤقتة (بمعرّف
          &quot;placeholder-&quot;) — اضغط &quot;مزامنة من يوتيوب&quot; أعلاه
          لاستبدالها بفيديوهات قناة يوتيوب الحقيقية.
        </p>
      )}

      <div className="space-y-4">
        {videos.map((video) => (
          <div
            key={video.id}
            className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-4 sm:flex-row sm:items-center"
          >
            <div className="relative h-20 w-32 shrink-0 overflow-hidden rounded-lg bg-black">
              <Image
                src={video.thumbnailUrl}
                alt={video.title}
                fill
                sizes="128px"
                className="object-cover"
              />
            </div>

            <form
              action={updateVideo}
              className="grid flex-1 gap-3 sm:grid-cols-[2fr_1fr_auto_auto]"
            >
              <input type="hidden" name="id" value={video.id} />
              <input
                name="title"
                defaultValue={video.title}
                className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-accent"
              />
              <input
                name="categoryTag"
                defaultValue={video.categoryTag ?? ""}
                placeholder="تصنيف (اختياري)"
                className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-accent"
              />
              <label className="flex items-center gap-2 whitespace-nowrap text-xs">
                <input
                  type="checkbox"
                  name="featured"
                  defaultChecked={video.featured}
                />
                مميز
              </label>
              <label className="flex items-center gap-2 whitespace-nowrap text-xs">
                <input
                  type="checkbox"
                  name="hidden"
                  defaultChecked={video.hidden}
                />
                مخفي
              </label>
              <button
                type="submit"
                className="col-span-full justify-self-start rounded-full border border-border px-4 py-1.5 text-xs hover:border-accent hover:text-accent sm:col-span-1"
              >
                حفظ
              </button>
            </form>

            <form action={deleteVideo}>
              <input type="hidden" name="id" value={video.id} />
              <button
                type="submit"
                className="text-xs text-red-600 hover:underline"
              >
                حذف
              </button>
            </form>
          </div>
        ))}

        {videos.length === 0 && (
          <p className="rounded-2xl border border-border bg-surface p-8 text-center text-muted">
            لا توجد فيديوهات بعد.
          </p>
        )}
      </div>
    </div>
  );
}
