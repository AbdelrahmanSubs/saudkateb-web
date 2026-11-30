import { apiGet } from "@/lib/api-client";
import { siteConfig } from "@/lib/site-config";
import { resolveMediaUrl } from "@/lib/media";

const FALLBACK = {
  name: "د. سعود كاتب",
  nameEn: "Dr. Saud Kateb",
  title: "كاتب وإعلامي سعودي",
  bio: "",
  longBio: "",
  avatar: "/images/saud-avatar.jpg",
  website: "https://saudkateb.com",
};

type AuthorRow = {
  name: string;
  nameEn: string | null;
  title: string | null;
  bio: string | null;
  longBio: string | null;
  avatar: string | null;
  website: string | null;
} | null;

export async function getAuthorProfile() {
  let row: AuthorRow = null;
  try {
    const result = await apiGet<{ author: AuthorRow }>("/api/author");
    row = result.author;
  } catch {
    row = null;
  }

  return {
    name: row?.name ?? FALLBACK.name,
    nameEn: row?.nameEn ?? FALLBACK.nameEn,
    title: row?.title ?? FALLBACK.title,
    bio: row?.bio ?? FALLBACK.bio,
    longBio: row?.longBio ?? FALLBACK.longBio,
    avatar: resolveMediaUrl(row?.avatar) || FALLBACK.avatar,
    website: row?.website ?? FALLBACK.website,
    ...siteConfig,
  };
}

export type AuthorProfile = Awaited<ReturnType<typeof getAuthorProfile>>;
