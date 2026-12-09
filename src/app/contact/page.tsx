import type { ReactNode } from "react";
import { getSocialLinks } from "@/lib/data/social-links";
import ContactForm from "@/components/ContactForm";
import Breadcrumb from "@/components/Breadcrumb";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "تواصل معي",
  description:
    "للمقابلات أو التعاون أو مجرد إلقاء التحية — تواصل مع د. سعود كاتب مباشرة.",
  path: "/contact",
});

const PLATFORM_LABELS: Record<string, string> = {
  youtube: "يوتيوب",
  website: "الموقع الإلكتروني",
  twitter: "تويتر (X)",
  linkedin: "لينكدإن",
  instagram: "إنستغرام",
  facebook: "فيسبوك",
};

const PLATFORM_ICONS: Record<string, ReactNode> = {
  youtube: (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
    </svg>
  ),
  website: (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="1.8">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 4 6 4 9s-1.5 6.4-4 9c-2.5-2.6-4-6-4-9s1.5-6.4 4-9Z" />
    </svg>
  ),
  twitter: (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
      <path d="M18.9 2H22l-7.6 8.7L23.3 22h-7.1l-5.6-6.8L4.1 22H1l8.2-9.3L0.8 2h7.3l5 6.2L18.9 2Zm-1.2 18h1.9L7.4 4h-2l12.3 16Z" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
      <path d="M20.4 20.4h-3.6v-5.6c0-1.3 0-3-1.9-3s-2.1 1.5-2.1 2.9v5.7H9.2V9h3.5v1.6h.1c.5-.9 1.7-1.9 3.4-1.9 3.7 0 4.4 2.4 4.4 5.6v6.1ZM5.3 7.4a2.1 2.1 0 1 1 0-4.1 2.1 2.1 0 0 1 0 4.1ZM7.1 20.4H3.5V9h3.6v11.4Z" />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  facebook: (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
      <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.4v7A10 10 0 0 0 22 12Z" />
    </svg>
  ),
};

export default async function ContactPage() {
  const socialLinks = await getSocialLinks();
  const realLinks = socialLinks.filter((link) => !link.isPlaceholder);

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <Breadcrumb items={[{ label: "تواصل معي" }]} />
      <header className="mb-14 max-w-2xl">
        <p className="text-sm tracking-wide text-accent">تواصل معي</p>
        <h1 className="mt-3 font-serif-heading text-4xl md:text-5xl">
          لنتواصل معاً
        </h1>
        <p className="mt-4 text-lg text-muted">
          للمقابلات أو التعاون أو مجرد إلقاء التحية — أرسل رسالتك أدناه.
        </p>
      </header>

      <div className="grid gap-12 md:grid-cols-[1fr_1.4fr]">
        <aside className="space-y-8">
          {realLinks.length > 0 && (
            <div>
              <h2 className="font-serif-heading text-xl">تابعني</h2>
              <div className="mt-3 flex flex-wrap gap-3">
                {realLinks.map((link) => (
                  <a
                    key={link.platform}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={PLATFORM_LABELS[link.platform] ?? link.platform}
                    title={PLATFORM_LABELS[link.platform] ?? link.platform}
                    className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-border text-foreground transition-colors hover:border-accent hover:bg-accent hover:text-white"
                  >
                    {link.iconUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={link.iconUrl}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      PLATFORM_ICONS[link.platform] ?? (
                        <span className="text-xs">
                          {link.platform.charAt(0).toUpperCase()}
                        </span>
                      )
                    )}
                  </a>
                ))}
              </div>
            </div>
          )}

          <div>
            <h2 className="font-serif-heading text-xl">البريد الإلكتروني</h2>
            <p dir="ltr" className="mt-1 text-right text-muted">
              hello@saudkateb.com
            </p>
          </div>

          <div>
            <h2 className="font-serif-heading text-xl">الموقع الجغرافي</h2>
            <p className="mt-1 text-muted">الرياض، المملكة العربية السعودية</p>
          </div>
        </aside>

        <div className="rounded-2xl border border-border bg-surface p-8">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
