import { getNewsletters } from "@/lib/data/newsletters";
import { countPostsByNewsletterName } from "@/lib/data/posts";
import NewslettersGrid from "@/components/NewslettersGrid";
import Breadcrumb from "@/components/Breadcrumb";
import SocialLinks from "@/components/SocialLinks";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "النشرات والصحف",
  description:
    "الصحف والنشرات الشريكة التي ينشر فيها د. سعود كاتب مقالاته وتحليلاته.",
  path: "/newsletters",
});

export default async function NewslettersPage() {
  const newsletters = await getNewsletters();
  const counts = await Promise.all(
    newsletters.map((n) => countPostsByNewsletterName(n.name)),
  );
  const items = newsletters.map((n, i) => ({ ...n, count: counts[i] }));

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <Breadcrumb items={[{ label: "الصحف" }]} />
      <header className="mb-14 max-w-2xl">
        <p className="text-sm tracking-wide text-accent">النشرات</p>
        <h1 className="mt-3 font-serif-heading text-4xl md:text-5xl">
          الصحف والنشرات
        </h1>
        <p className="mt-4 text-lg text-muted">
          الصحف التي ينشر فيها د. سعود كاتب مقالاته وتحليلاته بشكل دوري.
        </p>
        <SocialLinks className="mt-6 flex flex-wrap gap-3" />
      </header>

      <NewslettersGrid items={items} />
    </div>
  );
}
