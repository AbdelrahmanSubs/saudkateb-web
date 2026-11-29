import { getSocialLinks } from "@/lib/data/social-links";

const PLATFORM_LABELS: Record<string, string> = {
  youtube: "يوتيوب",
  website: "الموقع الإلكتروني",
  twitter: "تويتر (X)",
  linkedin: "لينكدإن",
  instagram: "إنستغرام",
  facebook: "فيسبوك",
};

export default async function SocialLinksList({
  className,
}: {
  className?: string;
}) {
  const links = await getSocialLinks();
  const realLinks = links.filter((link) => !link.isPlaceholder);

  if (realLinks.length === 0) return null;

  return (
    <>
      {realLinks.map((link) => (
        <a
          key={link.platform}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className={className}
        >
          {PLATFORM_LABELS[link.platform] ?? link.platform}
        </a>
      ))}
    </>
  );
}
