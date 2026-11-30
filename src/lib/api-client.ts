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

// Shared hosting can briefly reject requests under the burst of concurrent
// fetches Next.js fires during static generation (build-time), even though
// the API is otherwise healthy. Retry transient server errors with backoff
// instead of failing the whole build on one blip.
const RETRYABLE_STATUSES = new Set([502, 503, 504]);
const MAX_RETRIES = 4;
const RETRY_BASE_DELAY_MS = 500;

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function request<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  let lastError: unknown;

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    try {
      const res = await fetch(`${API_BASE_URL}${path}`, {
        ...options,
        headers: {
          "Content-Type": "application/json",
          ...options.headers,
        },
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        const error = new ApiError(
          res.status,
          body?.error ?? `API error ${res.status}`,
        );
        if (RETRYABLE_STATUSES.has(res.status) && attempt < MAX_RETRIES) {
          lastError = error;
          await sleep(RETRY_BASE_DELAY_MS * 2 ** attempt);
          continue;
        }
        throw error;
      }

      return res.json() as Promise<T>;
    } catch (err) {
      const isNetworkError = !(err instanceof ApiError);
      if (isNetworkError && attempt < MAX_RETRIES) {
        lastError = err;
        await sleep(RETRY_BASE_DELAY_MS * 2 ** attempt);
        continue;
      }
      throw err;
    }
  }

  throw lastError;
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
