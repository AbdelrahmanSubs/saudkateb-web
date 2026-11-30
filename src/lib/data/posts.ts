import { apiGet } from "@/lib/api-client";

export type PostDTO = {
  slug: string;
  title: string;
  excerpt: string;
  category: string | null;
  date: string;
  readTime: string;
  cover: string;
  content: string;
  source: string | null;
  sourceLogo: string | null;
};

export type PostListItemDTO = Omit<PostDTO, "content">;

/** Generated cover image (template + post title + newsletter's circular logo). */
export function getPostCoverUrl(post: { slug: string }): string {
  return `/covers/${encodeURIComponent(post.slug)}`;
}

export async function getAllPosts(): Promise<PostListItemDTO[]> {
  const { posts } = await apiGet<{ posts: PostListItemDTO[] }>(
    "/api/posts?pageSize=500",
  );
  return posts;
}

export async function getFeaturedPosts(
  limit: number,
): Promise<PostListItemDTO[]> {
  const { posts } = await apiGet<{ posts: PostListItemDTO[] }>(
    `/api/posts/featured?limit=${limit}`,
  );
  return posts;
}

export async function getPostBySlug(slug: string): Promise<PostDTO | null> {
  try {
    return await apiGet<PostDTO>(`/api/posts/${encodeURIComponent(slug)}`);
  } catch {
    return null;
  }
}

export async function getPostsByNewsletterName(
  name: string,
  limit?: number,
): Promise<PostListItemDTO[]> {
  const query = limit ? `?limit=${limit}` : "";
  const { posts } = await apiGet<{ posts: PostListItemDTO[] }>(
    `/api/posts/by-newsletter/${encodeURIComponent(name)}${query}`,
  );
  return posts;
}

export async function countPostsByNewsletterName(
  name: string,
): Promise<number> {
  const { count } = await apiGet<{ count: number }>(
    `/api/posts/count-by-newsletter/${encodeURIComponent(name)}`,
  );
  return count;
}

export async function getLatestPosts(
  limit: number,
  excludeSlug?: string,
): Promise<PostListItemDTO[]> {
  const params = new URLSearchParams({ limit: String(limit) });
  if (excludeSlug) params.set("exclude", excludeSlug);
  const { posts } = await apiGet<{ posts: PostListItemDTO[] }>(
    `/api/posts/latest?${params.toString()}`,
  );
  return posts;
}

export async function getRelatedPosts(
  category: string | null,
  excludeSlug: string,
  limit: number,
): Promise<PostListItemDTO[]> {
  if (!category) return [];
  const params = new URLSearchParams({
    category,
    exclude: excludeSlug,
    limit: String(limit),
  });
  const { posts } = await apiGet<{ posts: PostListItemDTO[] }>(
    `/api/posts/related?${params.toString()}`,
  );
  return posts;
}

export async function queryPosts(params: {
  newsletter?: string;
  category?: string;
  page?: number;
  pageSize?: number;
}): Promise<{ posts: PostListItemDTO[]; total: number; page: number; pageSize: number }> {
  const search = new URLSearchParams();
  if (params.newsletter) search.set("newsletter", params.newsletter);
  if (params.category) search.set("category", params.category);
  if (params.page) search.set("page", String(params.page));
  if (params.pageSize) search.set("pageSize", String(params.pageSize));

  return apiGet(`/api/posts?${search.toString()}`);
}

export async function getAllPostSlugs(): Promise<string[]> {
  const { slugs } = await apiGet<{ slugs: { slug: string }[] }>(
    "/api/posts/slugs",
  );
  return slugs.map((s) => s.slug);
}
