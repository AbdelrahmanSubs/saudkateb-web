import Image from "next/image";
import Link from "next/link";
import { getNewsletters } from "@/lib/data/newsletters";
import { countPostsByNewsletterName } from "@/lib/data/posts";

export default async function NewslettersRow() {
  const newsletters = await getNewsletters();
  const counts = await Promise.all(
    newsletters.map((n) => countPostsByNewsletterName(n.name)),
  );

  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-10">
          <p className="text-sm tracking-wide text-accent">ننشر مقالاتنا في</p>
          <h2 className="font-serif-heading text-3xl">الصحف والنشرات الشريكة</h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {newsletters.map((newsletter, i) => {
            const count = counts[i];

            return (
              <Link
                key={newsletter.name}
                href={`/newsletters/${encodeURIComponent(newsletter.name)}`}
                className="group flex items-center gap-4 rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-background">
                  {newsletter.logo ? (
                    <Image
                      src={newsletter.logo}
                      alt={newsletter.name}
                      width={56}
                      height={56}
                      className="object-contain p-1"
                    />
                  ) : (
                    <span className="font-serif-heading text-xl text-accent">
                      {newsletter.name.charAt(0)}
                    </span>
                  )}
                </div>
                <div>
                  <h3 className="font-serif-heading text-lg group-hover:text-accent">
                    صحيفة {newsletter.name}
                  </h3>
                  <p className="text-sm text-muted">{newsletter.tagline}</p>
                  <p className="mt-1 text-xs text-accent">
                    {count} {count === 1 ? "مقال منشور" : "مقالات منشورة"}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
