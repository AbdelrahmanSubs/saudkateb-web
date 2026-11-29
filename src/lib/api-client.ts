const API_BASE_URL = process.env.API_BASE_URL ?? "http://localhost:4000";

// Public content only changes via the admin dashboard, so static pages can
// be revalidated periodically (ISR) instead of being fully dynamic.
const REVALIDATE_SECONDS = 300;

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

async function request<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new ApiError(res.status, body?.error ?? `API error ${res.status}`);
  }

  return res.json() as Promise<T>;
}

/** Public, unauthenticated reads — cacheable/revalidatable, enables static generation. */
export function apiGet<T>(path: string): Promise<T> {
  return request<T>(path, {
    method: "GET",
    next: { revalidate: REVALIDATE_SECONDS },
  });
}

/** Admin-authenticated reads — always fresh, never cached. */
export function apiGetAuthed<T>(path: string, token: string): Promise<T> {
  return request<T>(path, {
    method: "GET",
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
}

export function apiPost<T>(
  path: string,
  body: unknown,
  token?: string,
): Promise<T> {
  return request<T>(path, {
    method: "POST",
    body: JSON.stringify(body),
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    cache: "no-store",
  });
}

export function apiPut<T>(
  path: string,
  body: unknown,
  token?: string,
): Promise<T> {
  return request<T>(path, {
    method: "PUT",
    body: JSON.stringify(body),
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    cache: "no-store",
  });
}

export function apiDelete<T>(path: string, token?: string): Promise<T> {
  return request<T>(path, {
    method: "DELETE",
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    cache: "no-store",
  });
}
