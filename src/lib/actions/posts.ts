"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdminAction } from "@/lib/auth";
import { apiPost, apiPut, apiDelete, ApiError } from "@/lib/api-client";

function readField(formData: FormData, name: string): string {
  return String(formData.get(name) ?? "").trim();
}

function postPayload(formData: FormData) {
  return {
    title: readField(formData, "title"),
    slug: readField(formData, "slug"),
    excerpt: readField(formData, "excerpt"),
    contentHtml: readField(formData, "contentHtml"),
    coverImage: readField(formData, "coverImage"),
    readTime: readField(formData, "readTime"),
    status: formData.get("status") === "DRAFT" ? "DRAFT" : "PUBLISHED",
    featured: formData.get("featured") === "on",
    metaTitle: readField(formData, "metaTitle"),
    metaDescription: readField(formData, "metaDescription"),
    ogImage: readField(formData, "ogImage"),
    categoryId: readField(formData, "categoryId") || null,
    newsletterId: readField(formData, "newsletterId") || null,
    publishedAt: readField(formData, "publishedAt"),
  };
}

export async function createPost(
  _prevState: { error?: string } | undefined,
  formData: FormData,
): Promise<{ error?: string }> {
  const token = await requireAdminAction();

  try {
    await apiPost("/api/admin/posts", postPayload(formData), token);
  } catch (e) {
    return { error: e instanceof ApiError ? e.message : "حدث خطأ غير متوقع" };
  }

  revalidatePath("/admin/posts");
  revalidatePath("/blog");
  redirect("/admin/posts");
}

export async function updatePost(
  _prevState: { error?: string } | undefined,
  formData: FormData,
): Promise<{ error?: string }> {
  const token = await requireAdminAction();
  const id = formData.get("id");

  try {
    await apiPut(`/api/admin/posts/${id}`, postPayload(formData), token);
  } catch (e) {
    return { error: e instanceof ApiError ? e.message : "حدث خطأ غير متوقع" };
  }

  revalidatePath("/admin/posts");
  revalidatePath("/blog");
  redirect("/admin/posts");
}

export async function deletePost(formData: FormData): Promise<void> {
  const token = await requireAdminAction();
  const id = formData.get("id");
  if (!id) return;

  await apiDelete(`/api/admin/posts/${id}`, token).catch(() => {});

  revalidatePath("/admin/posts");
  revalidatePath("/blog");
}
