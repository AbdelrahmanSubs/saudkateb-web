import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { apiPost, ApiError } from "@/lib/api-client";

export const SESSION_COOKIE = "admin_token";
const COOKIE_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days, matches backend JWT TTL

/** Calls the Express backend's login endpoint; returns the JWT or an error message. */
export async function loginToBackend(
  password: string,
): Promise<{ token: string } | { error: string }> {
  try {
    const result = await apiPost<{ token: string }>("/api/admin/login", {
      password,
    });
    return result;
  } catch (e) {
    if (e instanceof ApiError) return { error: e.message };
    return { error: "تعذر الاتصال بالخادم" };
  }
}

export async function getAdminToken(): Promise<string | undefined> {
  const cookieStore = await cookies();
  return cookieStore.get(SESSION_COOKIE)?.value;
}

export async function isAuthenticated(): Promise<boolean> {
  return Boolean(await getAdminToken());
}

/** Call at the top of protected admin pages/layouts. Redirects if not logged in. */
export async function requireAdmin(): Promise<string> {
  const token = await getAdminToken();
  if (!token) {
    redirect("/admin/login");
  }
  return token;
}

/** Call at the top of server actions that mutate data. Throws if not logged in. */
export async function requireAdminAction(): Promise<string> {
  const token = await getAdminToken();
  if (!token) {
    throw new Error("غير مصرح لك بتنفيذ هذا الإجراء");
  }
  return token;
}

export async function setAdminCookie(token: string) {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: COOKIE_TTL_MS / 1000,
  });
}

export async function clearAdminCookie() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}
