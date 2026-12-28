"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdminAction } from "@/lib/auth";
import { apiPost, apiPut, apiDelete, ApiError } from "@/lib/api-client";

function readField(formData: FormData, name: string): string {
  return String(formData.get(name) ?? "").trim();
}

function bookPayload(formData: FormData) {
  return {
    title: readField(formData, "title"),
    slug: readField(formData, "slug"),
    description: readField(formData, "description"),
    longDescription: readField(formData, "longDescription"),
    cover: readField(formData, "cover"),
    pdfUrl: readField(formData, "pdfUrl"),
    publishYear: readField(formData, "publishYear"),
    publisher: readField(formData, "publisher"),
    pages: readField(formData, "pages") || null,
    language: readField(formData, "language") || "العربية",
    price: readField(formData, "price"),
    buyUrl: readField(formData, "buyUrl"),
    status: formData.get("status") === "DRAFT" ? "DRAFT" : "PUBLISHED",
  };
}

export async function createBook(
  _prevState: { error?: string } | undefined,
  formData: FormData,
): Promise<{ error?: string }> {
  const token = await requireAdminAction();

  try {
    await apiPost("/api/admin/books", bookPayload(formData), token);
  } catch (e) {
    return { error: e instanceof ApiError ? e.message : "حدث خطأ غير متوقع" };
  }

  revalidatePath("/admin/books");
  revalidatePath("/blog");
  redirect("/admin/books");
}

export async function updateBook(
  _prevState: { error?: string } | undefined,
  formData: FormData,
): Promise<{ error?: string }> {
  const token = await requireAdminAction();
  const id = formData.get("id");

  try {
    await apiPut(`/api/admin/books/${id}`, bookPayload(formData), token);
  } catch (e) {
    return { error: e instanceof ApiError ? e.message : "حدث خطأ غير متوقع" };
  }

  revalidatePath("/admin/books");
  revalidatePath("/blog");
  redirect("/admin/books");
}

export async function deleteBook(formData: FormData): Promise<void> {
  const token = await requireAdminAction();
  const id = formData.get("id");
  if (!id) return;

  await apiDelete(`/api/admin/books/${id}`, token).catch(() => {});

  revalidatePath("/admin/books");
  revalidatePath("/blog");
}
