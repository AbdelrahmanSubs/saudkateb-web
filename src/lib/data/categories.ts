import { apiGet } from "@/lib/api-client";

export async function getCategories(): Promise<string[]> {
  const { categories } = await apiGet<{ categories: string[] }>(
    "/api/categories",
  );
  return categories;
}
