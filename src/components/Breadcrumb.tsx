import Link from "next/link";
import { SITE_URL } from "@/lib/site-config";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

export default function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  const crumbs: BreadcrumbItem[] = [{ label: "الرئيسية", href: "/" }, ...items];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.label,
      item: crumb.href ? `${SITE_URL}${crumb.href === "/" ? "" : crumb.href}` : undefined,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav aria-label="مسار التصفح" className="mb-8 text-sm text-muted">
        {crumbs.map((crumb, i) => {
          const isLast = i === crumbs.length - 1;
          return (
            <span key={`${crumb.label}-${i}`}>
              {i > 0 && <span className="mx-2">/</span>}
              {crumb.href && !isLast ? (
                <Link href={crumb.href} className="hover:text-accent">
                  {crumb.label}
                </Link>
              ) : (
                <span className={isLast ? "text-foreground" : ""}>
                  {crumb.label}
                </span>
              )}
            </span>
          );
        })}
      </nav>
    </>
  );
}
