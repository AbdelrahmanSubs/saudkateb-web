import { apiGet } from "@/lib/api-client";
import { resolveMediaUrl } from "@/lib/media";

export type NewsletterDTO = {
  name: string;
  tagline: string | null;
  logo: string | null;
};

const NEWSLETTER_ORDER = ["المدينة", "الشرق"];

function newsletterSortIndex(name: string): number {
  const index = NEWSLETTER_ORDER.indexOf(name);
  return index === -1 ? NEWSLETTER_ORDER.length : index;
}

export async function getNewsletters(): Promise<NewsletterDTO[]> {
  const { newsletters } = await apiGet<{ newsletters: NewsletterDTO[] }>(
    "/api/newsletters",
  );
  return newsletters
    .map((n) => ({
      ...n,
      logo: n.logo ? resolveMediaUrl(n.logo) : null,
    }))
    .sort((a, b) => newsletterSortIndex(a.name) - newsletterSortIndex(b.name));
}
