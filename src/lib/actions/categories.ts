"use server";

import { revalidatePath } from "next/cache";
import { requireAdminAction } from "@/lib/auth";
import { apiPost, apiPut } from "@/lib/api-client";

export async function createCategory(formData: FormData): Promise<void> {
  const token = await requireAdminAction();
  const name = String(formData.get("name") ?? "").trim();
  if (!name) return;

  await apiPost("/api/admin/categories", { name }, token).catch(() => {});

  revalidatePath("/admin/posts");
  revalidatePath("/blog");
}

export async function updateCategory(formData: FormData): Promise<void> {
  const token = await requireAdminAction();
  const id = formData.get("id");
  const name = String(formData.get("name") ?? "").trim();
  if (!id || !name) return;

  await apiPut(`/api/admin/categories/${id}`, { name }, token).catch(() => {});

  revalidatePath("/admin/posts");
  revalidatePath("/blog");
}
