import { apiGet } from "@/lib/api-client";
import { resolveMediaUrl } from "@/lib/media";

export type NewsletterDTO = {
  name: string;
  tagline: string | null;
  logo: string | null;
};

export async function getNewsletters(): Promise<NewsletterDTO[]> {
  const { newsletters } = await apiGet<{ newsletters: NewsletterDTO[] }>(
    "/api/newsletters",
  );
  return newsletters.map((n) => ({
    ...n,
    logo: n.logo ? resolveMediaUrl(n.logo) : null,
  }));
}
