/**
 * Static brand/site constants that aren't modeled in the DB (image asset
 * paths, external profile handles). These are combined with the DB-backed
 * Author row in src/lib/data/author.ts to form the full "author" object
 * consumed across the site.
 */
/**
 * Assumed production domain for canonical URLs, sitemap, OG tags, and
 * structured data. Confirm with the client before launch (see plan.txt
 * Phase 0.6) — if it changes, this is the only place to update.
 */
export const SITE_URL = "https://saudkateb.com";

export const siteConfig = {
  youtubeHandle: "@skateb5633",
  youtubeUrl: "https://www.youtube.com/@skateb5633",
  heroImage: "/images/saud-magazine-cover.jpg",
  bannerImage: "/images/saud-banner.jpg",
  bookImage: "/images/saud-book-signing.jpg",
  groupImage: "/images/saud-group.jpg",
  pressLogo: "/images/logo-almadina.png",
};
