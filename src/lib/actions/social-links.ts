"use server";

import { revalidatePath } from "next/cache";
import { requireAdminAction } from "@/lib/auth";
import { apiPost, apiPut, apiDelete } from "@/lib/api-client";

function readField(formData: FormData, name: string): string {
  return String(formData.get(name) ?? "").trim();
}

export async function createSocialLink(formData: FormData): Promise<void> {
  const token = await requireAdminAction();
  const platform = readField(formData, "platform");
  const url = readField(formData, "url");
  if (!platform || !url) return;

  const iconUrl = readField(formData, "iconUrl");

  await apiPost(
    "/api/admin/social-links",
    { platform, url, iconUrl },
    token,
  ).catch(() => {});

  revalidatePath("/admin/social-links");
  revalidatePath("/");
  revalidatePath("/contact");
}

export async function updateSocialLink(formData: FormData): Promise<void> {
  const token = await requireAdminAction();
  const id = formData.get("id");
  if (!id) return;

  await apiPut(
    `/api/admin/social-links/${id}`,
    {
      platform: readField(formData, "platform"),
      url: readField(formData, "url"),
      iconUrl: readField(formData, "iconUrl"),
      displayOrder: readField(formData, "displayOrder"),
    },
    token,
  ).catch(() => {});

  revalidatePath("/admin/social-links");
  revalidatePath("/");
  revalidatePath("/contact");
}

export async function deleteSocialLink(formData: FormData): Promise<void> {
  const token = await requireAdminAction();
  const id = formData.get("id");
  if (!id) return;

  await apiDelete(`/api/admin/social-links/${id}`, token).catch(() => {});

  revalidatePath("/admin/social-links");
  revalidatePath("/");
  revalidatePath("/contact");
}
