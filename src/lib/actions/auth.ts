"use server";

import { redirect } from "next/navigation";
import { loginToBackend, setAdminCookie, clearAdminCookie } from "@/lib/auth";

export async function loginAction(
  _prevState: { error?: string } | undefined,
  formData: FormData,
): Promise<{ error?: string }> {
  const password = String(formData.get("password") ?? "");

  const result = await loginToBackend(password);
  if ("error" in result) {
    return { error: result.error };
  }

  await setAdminCookie(result.token);
  redirect("/admin");
}

export async function logoutAction() {
  await clearAdminCookie();
  redirect("/admin/login");
}
