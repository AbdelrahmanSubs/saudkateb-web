"use server";

import { revalidatePath } from "next/cache";
import { requireAdminAction } from "@/lib/auth";
import { apiPost, apiPut } from "@/lib/api-client";

function readField(formData: FormData, name: string): string {
  return String(formData.get(name) ?? "").trim();
}

export async function createNewsletter(formData: FormData): Promise<void> {
  const token = await requireAdminAction();
  const name = readField(formData, "name");
  if (!name) return;

  await apiPost(
    "/api/admin/newsletters",
    {
      name,
      tagline: readField(formData, "tagline"),
      logoUrl: readField(formData, "logoUrl"),
    },
    token,
  ).catch(() => {});

  revalidatePath("/admin/posts");
  revalidatePath("/blog");
  revalidatePath("/");
}

export async function updateNewsletter(formData: FormData): Promise<void> {
  const token = await requireAdminAction();
  const id = formData.get("id");
  const name = readField(formData, "name");
  if (!id || !name) return;

  await apiPut(
    `/api/admin/newsletters/${id}`,
    {
      name,
      tagline: readField(formData, "tagline"),
      logoUrl: readField(formData, "logoUrl"),
    },
    token,
  ).catch(() => {});

  revalidatePath("/admin/posts");
  revalidatePath("/blog");
  revalidatePath("/");
}
