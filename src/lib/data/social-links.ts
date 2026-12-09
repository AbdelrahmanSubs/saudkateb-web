import { apiGet } from "@/lib/api-client";
import { resolveMediaUrl } from "@/lib/media";

export type SocialLinkDTO = {
  platform: string;
  url: string;
  iconUrl: string | null;
  isPlaceholder: boolean;
};

export async function getSocialLinks(): Promise<SocialLinkDTO[]> {
  const { links } = await apiGet<{ links: SocialLinkDTO[] }>(
    "/api/social-links",
  );
  return links.map((link) => ({
    ...link,
    iconUrl: link.iconUrl ? resolveMediaUrl(link.iconUrl) : null,
  }));
}
