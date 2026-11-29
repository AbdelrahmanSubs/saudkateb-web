import { apiGet } from "@/lib/api-client";

export type SocialLinkDTO = {
  platform: string;
  url: string;
  isPlaceholder: boolean;
};

export async function getSocialLinks(): Promise<SocialLinkDTO[]> {
  const { links } = await apiGet<{ links: SocialLinkDTO[] }>(
    "/api/social-links",
  );
  return links;
}
