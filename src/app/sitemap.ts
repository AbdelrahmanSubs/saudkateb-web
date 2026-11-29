import type { MetadataRoute } from "next";
import { apiGet } from "@/lib/api-client";
import { getNewsletters } from "@/lib/data/newsletters";
import { SITE_URL } from "@/lib/site-config";

type SlugEntry = { slug: string; updatedAt: string };

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [{ slugs: posts }, { slugs: books }, newsletters] = await Promise.all([
    apiGet<{ slugs: SlugEntry[] }>("/api/posts/slugs"),
    apiGet<{ slugs: SlugEntry[] }>("/api/books/slugs"),
    getNewsletters(),
  ]);

  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: "daily", priority: 1 },
    { url: `${SITE_URL}/blog`, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/newsletters`, changeFrequency: "weekly", priority: 0.6 },
    { url: `${SITE_URL}/books`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/videos`, changeFrequency: "weekly", priority: 0.6 },
    { url: `${SITE_URL}/contact`, changeFrequency: "yearly", priority: 0.3 },
  ];

  const newsletterEntries: MetadataRoute.Sitemap = newsletters.map((n) => ({
    url: `${SITE_URL}/newsletters/${encodeURIComponent(n.name)}`,
    changeFrequency: "weekly",
    priority: 0.5,
  }));

  const postEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_URL}/blog/${encodeURIComponent(post.slug)}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const bookEntries: MetadataRoute.Sitemap = books.map((book) => ({
    url: `${SITE_URL}/books/${encodeURIComponent(book.slug)}`,
    lastModified: new Date(book.updatedAt),
    changeFrequency: "yearly",
    priority: 0.5,
  }));

  return [...staticPages, ...newsletterEntries, ...postEntries, ...bookEntries];
}
