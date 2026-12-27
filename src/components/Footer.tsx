import Link from "next/link";
import type { AuthorProfile } from "@/lib/data/author";
import SocialLinks from "@/components/SocialLinks";

export default async function Footer({ author }: { author: AuthorProfile }) {
  return (
    <footer className="mt-24 border-t border-border bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-serif-heading text-lg">{author.name}</p>
          <p className="mt-1 max-w-sm text-sm text-muted">{author.title}</p>
          <p className="mt-2 max-w-sm text-xs text-muted">
            &quot;في الدبلوماسية والإعلام.. وما بينهما من فكر وتأثير&quot;
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm">
          <Link href="/blog" className="text-muted hover:text-accent">
            المدونة
          </Link>
          <Link href="/videos" className="text-muted hover:text-accent">
            الفيديوهات
          </Link>
          <Link href="/contact" className="text-muted hover:text-accent">
            تواصل معي
          </Link>
          <SocialLinks />
        </div>
      </div>

      <div className="border-t border-border px-6 py-6 text-center text-xs text-muted">
        <p>© 2026 {author.name}. جميع الحقوق محفوظة.</p>
        <p className="mt-1">
          تصميم وتطوير{" "}
          <a
            href="https://substq.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted underline underline-offset-2 hover:text-accent"
          >
            SubsTQ
          </a>
        </p>
      </div>
    </footer>
  );
}
