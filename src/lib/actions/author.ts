"use server";

import { revalidatePath } from "next/cache";
import { requireAdminAction } from "@/lib/auth";
import { apiPut } from "@/lib/api-client";

function readField(formData: FormData, name: string): string {
  return String(formData.get(name) ?? "").trim();
}

export async function updateAuthor(formData: FormData): Promise<void> {
  const token = await requireAdminAction();

  await apiPut(
    "/api/admin/author",
    {
      name: readField(formData, "name"),
      nameEn: readField(formData, "nameEn"),
      title: readField(formData, "title"),
      bio: readField(formData, "bio"),
      longBio: readField(formData, "longBio"),
      avatar: readField(formData, "avatar"),
      website: readField(formData, "website"),
    },
    token,
  ).catch(() => {});

  revalidatePath("/admin/author");
  revalidatePath("/");
  revalidatePath("/about");
}
