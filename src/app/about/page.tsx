import Image from "next/image";
import Link from "next/link";
import { getAuthorProfile } from "@/lib/data/author";
import Breadcrumb from "@/components/Breadcrumb";
import SocialLinks from "@/components/SocialLinks";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "عن الكاتب",
  description:
    "نبذة عن د. سعود كاتب: التعليم والمسيرة الأكاديمية والدبلوماسية والإعلامية، والمؤلفات.",
  path: "/about",
});

export default async function AboutPage() {
  const author = await getAuthorProfile();
  const paragraphs = (author.longBio || author.bio)
    .split("\n")
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <Breadcrumb items={[{ label: "عن الكاتب" }]} />
      <header className="mb-12 flex flex-col items-center text-center">
        <div className="relative mb-6 h-32 w-32 overflow-hidden rounded-full shadow-lg">
          <Image
            src={author.avatar}
            alt={author.name}
            fill
            sizes="128px"
            className="object-cover"
          />
        </div>
        <p className="text-sm tracking-wide text-accent">عن الكاتب</p>
        <h1 className="mt-3 font-serif-heading text-4xl md:text-5xl">
          {author.name}
        </h1>
        <p className="mt-3 text-lg text-muted">{author.title}</p>
        <SocialLinks className="mt-5 flex flex-wrap justify-center gap-3" />
      </header>

      <article className="space-y-6 text-lg leading-loose text-foreground">
        {paragraphs.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </article>

      <div className="mt-14 flex justify-center">
        <Link
          href="/contact"
          className="rounded-full bg-accent px-8 py-3 text-sm text-white transition-colors hover:bg-accent-dark"
        >
          تواصل معي
        </Link>
      </div>
    </div>
  );
}
