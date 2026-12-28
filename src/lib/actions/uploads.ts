"use server";

import { requireAdminAction } from "@/lib/auth";

const API_BASE_URL = process.env.API_BASE_URL ?? "http://localhost:4000";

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

export async function uploadPdf(
  formData: FormData,
): Promise<{ url?: string; error?: string }> {
  const token = await requireAdminAction();

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return { error: "لم يتم اختيار ملف" };
  }
  if (file.type !== "application/pdf") {
    return { error: "الملف المختار ليس بصيغة PDF" };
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
      return { error: body?.error ?? "فشل رفع الملف" };
    }

    return { url: body.url as string };
  } catch {
    return {
      error: "تعذر الاتصال بالخادم. تأكد من أن الخادم يعمل وحاول مرة أخرى.",
    };
  }
}
