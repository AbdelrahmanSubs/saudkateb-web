const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000";

/**
 * Uploaded files (book covers, author avatar, newsletter logos, …) are
 * stored as portable relative paths like "/uploads/xyz.jpg" — the file
 * actually lives on the backend, so this resolves it to a full URL for
 * display. Bundled frontend assets (e.g. "/images/foo.png") and already
 * absolute URLs are returned unchanged.
 */
export function resolveMediaUrl(src: string | null | undefined): string {
  if (!src) return "";
  if (/^https?:\/\//.test(src)) return src;
  if (src.startsWith("/uploads/")) return `${API_BASE_URL}${src}`;
  return src;
}
