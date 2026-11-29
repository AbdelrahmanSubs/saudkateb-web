import type { Metadata } from "next";
import { SITE_URL } from "@/lib/site-config";

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
};

export function buildPageMetadata({
  title,
  description,
  path,
  image,
  type = "website",
}: PageMetaInput): Metadata {
  const url = `${SITE_URL}${path}`;
  const images = [image ?? "/images/saud-avatar.jpg"];

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      title,
      description,
      url,
      images,
      locale: "ar_SA",
      siteName: "د. سعود كاتب",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images,
    },
  };
}
