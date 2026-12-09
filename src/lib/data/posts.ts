import { apiGet } from "@/lib/api-client";
import { resolveMediaUrl } from "@/lib/media";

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

function resolvePostCover<T extends { cover: string }>(post: T): T {
  return { ...post, cover: resolveMediaUrl(post.cover) || post.cover };
}

export async function getAllPosts(): Promise<PostListItemDTO[]> {
  const { posts } = await apiGet<{ posts: PostListItemDTO[] }>(
    "/api/posts?pageSize=500",
  );
  return posts.map(resolvePostCover);
}

export async function getFeaturedPosts(
  limit: number,
): Promise<PostListItemDTO[]> {
  const { posts } = await apiGet<{ posts: PostListItemDTO[] }>(
    `/api/posts/featured?limit=${limit}`,
  );
  return posts.map(resolvePostCover);
}

export async function getPostBySlug(slug: string): Promise<PostDTO | null> {
  try {
    const post = await apiGet<PostDTO>(`/api/posts/${encodeURIComponent(slug)}`);
    return resolvePostCover(post);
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
  return posts.map(resolvePostCover);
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
  return posts.map(resolvePostCover);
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
  return posts.map(resolvePostCover);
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

  const result = await apiGet<{
    posts: PostListItemDTO[];
    total: number;
    page: number;
    pageSize: number;
  }>(`/api/posts?${search.toString()}`);
  return { ...result, posts: result.posts.map(resolvePostCover) };
}

export async function getAllPostSlugs(): Promise<string[]> {
  const { slugs } = await apiGet<{ slugs: { slug: string }[] }>(
    "/api/posts/slugs",
  );
  return slugs.map((s) => s.slug);
}
