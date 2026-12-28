"use server";

import { requireAdminAction } from "@/lib/auth";

const API_BASE_URL = process.env.API_BASE_URL ?? "http://localhost:4000";
const PUBLIC_API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000";

/**
 * Vercel's serverless functions reject request bodies over ~4.5MB regardless of
 * Next.js's own `serverActions.bodySizeLimit` setting, so large files (PDFs) can't
 * be proxied through a server action. This issues a short-lived credential so the
 * browser can upload directly to the backend instead, bypassing the Vercel function.
 */
export async function getDirectUploadCredentials(): Promise<{
  token: string;
  uploadUrl: string;
}> {
  const token = await requireAdminAction();
  return { token, uploadUrl: `${PUBLIC_API_BASE_URL}/api/admin/upload` };
}

export async function uploadImage(
  formData: FormData,
): Promise<{ url?: string; error?: string }> {
  const token = await requireAdminAction();

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return { error: "لم يتم اختيار ملف" };
  }
  if (!file.type.startsWith("image/")) {
    return { error: "الملف المختار ليس صورة" };
  }

  const forwardData = new FormData();
  forwardData.append("file", file, file.name);

  try {
    const res = await fetch(`${API_BASE_URL}/api/admin/upload`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
      body: forwardData,
    });

    const body = await res.json().catch(() => ({}));

    if (!res.ok) {
      return { error: body?.error ?? "فشل رفع الصورة" };
    }

    return { url: body.url as string };
  } catch {
    return {
      error: "تعذر الاتصال بالخادم. تأكد من أن الخادم يعمل وحاول مرة أخرى.",
    };
  }
}
