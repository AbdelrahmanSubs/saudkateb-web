import Image from "next/image";
import { getAuthorProfile } from "@/lib/data/author";
import { getVideos } from "@/lib/data/videos";
import Breadcrumb from "@/components/Breadcrumb";
import SocialLinks from "@/components/SocialLinks";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "الفيديوهات",
  description:
    "فيديوهات وحوارات ولقطات من خلف الكواليس من رحلة الكتابة والإعلام، من قناة د. سعود كاتب على يوتيوب.",
  path: "/videos",
});

export default async function VideosPage() {
  const [author, videos] = await Promise.all([
    getAuthorProfile(),
    getVideos(),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <Breadcrumb items={[{ label: "الفيديوهات" }]} />
      <header className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="text-sm tracking-wide text-accent">الفيديوهات</p>
          <h1 className="mt-3 font-serif-heading text-4xl md:text-5xl">
            شاهد واستمع
          </h1>
          <p className="mt-4 text-lg text-muted">
            حوارات وقراءات ولقطات من خلف الكواليس من رحلة الكتابة والإعلام.
          </p>
          <SocialLinks className="mt-6 flex flex-wrap gap-3" />
        </div>

        <a
          href={author.youtubeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm text-background transition-colors hover:bg-accent-dark"
        >
          اشترك في القناة
        </a>
      </header>

      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        {videos.map((video, i) => (
          <a
            key={`${video.id}-${i}`}
            href={`https://www.youtube.com/watch?v=${video.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group block overflow-hidden rounded-2xl border border-border bg-surface transition-shadow hover:shadow-lg"
          >
            <div className="relative aspect-video overflow-hidden bg-black">
              <Image
                src={video.thumbnail}
                alt={video.title}
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 90vw"
                className="object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors group-hover:bg-black/30">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90">
                  <div className="mr-[-2px] h-0 w-0 border-y-8 border-r-[14px] border-y-transparent border-r-foreground" />
                </div>
              </div>
              <span className="absolute bottom-2 left-2 rounded bg-black/80 px-1.5 py-0.5 text-xs text-white">
                {video.duration}
              </span>
            </div>
            <div className="p-6">
              <h2 className="font-serif-heading text-lg leading-snug">
                {video.title}
              </h2>
              <div className="mt-2 flex items-center gap-3 text-xs text-muted">
                <span>{video.views}</span>
                <span className="text-border">·</span>
                <time>
                  {new Date(video.date).toLocaleDateString(
                    "ar-SA-u-ca-gregory",
                    {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    },
                  )}
                </time>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
