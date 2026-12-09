"use server";

import { revalidatePath } from "next/cache";
import { requireAdminAction } from "@/lib/auth";
import { redirect } from "next/navigation";
import { apiPut, apiDelete, apiPost, ApiError } from "@/lib/api-client";

function readField(formData: FormData, name: string): string {
  return String(formData.get(name) ?? "").trim();
}

export async function createVideo(
  _prevState: { error?: string } | undefined,
  formData: FormData,
): Promise<{ error?: string }> {
  const token = await requireAdminAction();

  try {
    await apiPost(
      "/api/admin/videos",
      {
        title: readField(formData, "title"),
        thumbnailUrl: readField(formData, "thumbnailUrl"),
        publishedAt: readField(formData, "publishedAt"),
        youtubeUrl: readField(formData, "youtubeUrl"),
      },
      token,
    );
  } catch (e) {
    return { error: e instanceof ApiError ? e.message : "حدث خطأ غير متوقع" };
  }

  revalidatePath("/admin/videos");
  revalidatePath("/videos");
  revalidatePath("/");
  redirect("/admin/videos");
}

export async function updateVideo(formData: FormData): Promise<void> {
  const token = await requireAdminAction();
  const id = formData.get("id");
  if (!id) return;

  await apiPut(
    `/api/admin/videos/${id}`,
    {
      title: readField(formData, "title"),
      categoryTag: readField(formData, "categoryTag"),
      featured: formData.get("featured") === "on",
      hidden: formData.get("hidden") === "on",
    },
    token,
  ).catch(() => {});

  revalidatePath("/admin/videos");
  revalidatePath("/videos");
  revalidatePath("/");
}

export async function deleteVideo(formData: FormData): Promise<void> {
  const token = await requireAdminAction();
  const id = formData.get("id");
  if (!id) return;

  await apiDelete(`/api/admin/videos/${id}`, token).catch(() => {});

  revalidatePath("/admin/videos");
  revalidatePath("/videos");
  revalidatePath("/");
}

export async function syncVideosFromYoutube(): Promise<{
  ok: boolean;
  message: string;
}> {
  const token = await requireAdminAction();

  try {
    const result = await apiPost<{ ok: boolean; synced: number; total: number }>(
      "/api/admin/videos/sync",
      {},
      token,
    );
    revalidatePath("/admin/videos");
    revalidatePath("/videos");
    revalidatePath("/");
    return {
      ok: true,
      message: `تمت مزامنة ${result.synced} من أصل ${result.total} فيديو من قناة يوتيوب.`,
    };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "تعذرت مزامنة فيديوهات يوتيوب.",
    };
  }
}
