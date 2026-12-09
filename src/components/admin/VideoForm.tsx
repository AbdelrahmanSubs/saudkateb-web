"use client";

import { useActionState } from "react";
import { createVideo } from "@/lib/actions/videos";
import ImageUploadField from "@/components/admin/ImageUploadField";

const inputClass =
  "w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm outline-none focus:border-accent";
const labelClass = "mb-1.5 block text-sm text-muted";

export default function VideoForm() {
  const [state, formAction, pending] = useActionState(createVideo, undefined);

  return (
    <form action={formAction} className="max-w-3xl space-y-6">
      {state?.error && (
        <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </p>
      )}

      <div>
        <label className={labelClass} htmlFor="title">
          عنوان الفيديو
        </label>
        <input id="title" name="title" required className={inputClass} />
      </div>

      <ImageUploadField name="thumbnailUrl" label="صورة الغلاف" />

      <div>
        <label className={labelClass} htmlFor="publishedAt">
          تاريخ النشر
        </label>
        <input
          id="publishedAt"
          name="publishedAt"
          type="date"
          required
          className={inputClass}
        />
      </div>

      <div>
        <label className={labelClass} htmlFor="youtubeUrl">
          رابط فيديو يوتيوب
        </label>
        <input
          id="youtubeUrl"
          name="youtubeUrl"
          dir="ltr"
          required
          placeholder="https://www.youtube.com/watch?v=..."
          className={inputClass}
        />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-accent px-8 py-3 text-sm text-white hover:bg-accent-dark disabled:opacity-60"
      >
        {pending ? "جارٍ الحفظ..." : "إضافة الفيديو"}
      </button>
    </form>
  );
}
