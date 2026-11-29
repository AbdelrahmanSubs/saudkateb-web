import type { Metadata } from "next";
import { Amiri, Tajawal } from "next/font/google";
import "./globals.css";
import SiteChrome from "@/components/SiteChrome";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getAuthorProfile } from "@/lib/data/author";
import { getCategories } from "@/lib/data/categories";
import { SITE_URL } from "@/lib/site-config";

const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
});

const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "700"],
});

const DEFAULT_TITLE = "د. سعود كاتب — كاتب وإعلامي";
const DEFAULT_DESCRIPTION =
  "مقالات وتأملات وفيديوهات من الكاتب والإعلامي السعودي د. سعود كاتب، نائب وزير الخارجية السعودي الأسبق.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: "%s — د. سعود كاتب",
  },
  description: DEFAULT_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "ar_SA",
    siteName: "د. سعود كاتب",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: SITE_URL,
    images: ["/images/saud-avatar.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: ["/images/saud-avatar.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const [author, categories] = await Promise.all([
    getAuthorProfile(),
    getCategories(),
  ]);

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: author.name,
    alternateName: author.nameEn,
    jobTitle: author.title,
    description: author.bio,
    url: author.website,
    image: `${SITE_URL}${author.avatar}`,
    sameAs: [author.youtubeUrl, author.website].filter(Boolean),
  };

  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${amiri.variable} ${tajawal.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <SiteChrome
          header={<Header author={author} categories={categories} />}
          footer={<Footer author={author} />}
        >
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}
