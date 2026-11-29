import { apiGet } from "@/lib/api-client";

export type NewsletterDTO = {
  name: string;
  tagline: string | null;
  logo: string | null;
};

export async function getNewsletters(): Promise<NewsletterDTO[]> {
  const { newsletters } = await apiGet<{ newsletters: NewsletterDTO[] }>(
    "/api/newsletters",
  );
  return newsletters;
}
