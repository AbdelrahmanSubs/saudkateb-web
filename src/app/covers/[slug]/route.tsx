import { ImageResponse } from "next/og";
import fs from "node:fs/promises";
import path from "node:path";
import { getPostBySlug } from "@/lib/data/posts";
import { resolveMediaUrl } from "@/lib/media";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const WIDTH = 1672;
const HEIGHT = 941;
const ACCENT = "#15402f";
const GOLD = "#c9a34e";

async function loadPublicAsset(relativePath: string): Promise<Buffer> {
  const filePath = path.join(process.cwd(), "public", relativePath);
  return fs.readFile(filePath);
}

function toDataUri(buffer: Buffer, mime: string): string {
  return `data:${mime};base64,${buffer.toString("base64")}`;
}

async function loadLogoDataUri(logoUrl: string | null): Promise<string | null> {
  if (!logoUrl) return null;
  try {
    if (logoUrl.startsWith("http")) {
      const res = await fetch(logoUrl);
      if (!res.ok) return null;
      const buf = Buffer.from(await res.arrayBuffer());
      return toDataUri(buf, res.headers.get("content-type") ?? "image/png");
    }
    const buf = await loadPublicAsset(logoUrl.replace(/^\//, ""));
    return toDataUri(buf, "image/png");
  } catch {
    return null;
  }
}

/** Longer titles need a smaller font to stay inside the template's panel. */
function titleFontSize(title: string): number {
  if (title.length > 90) return 46;
  if (title.length > 60) return 56;
  if (title.length > 36) return 68;
  return 80;
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug: rawSlug } = await params;
  const slug = decodeURIComponent(rawSlug);

  const [bgBuffer, tajawalBold, post] = await Promise.all([
    loadPublicAsset("images/Blog-Temp.png"),
    loadPublicAsset("fonts/Tajawal-Bold.ttf"),
    getPostBySlug(slug),
  ]);

  const title = post?.title ?? "مقالات د. سعود كاتب";
  const logoDataUri = await loadLogoDataUri(
    post?.sourceLogo ? resolveMediaUrl(post.sourceLogo) : null,
  );
  const bgDataUri = toDataUri(bgBuffer, "image/png");
  const fontSize = titleFontSize(title);

  return new ImageResponse(
    (
      <div
        style={{
          width: WIDTH,
          height: HEIGHT,
          display: "flex",
          position: "relative",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={bgDataUri}
          alt=""
          width={WIDTH}
          height={HEIGHT}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: WIDTH,
            height: HEIGHT,
          }}
        />

        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: WIDTH,
            height: HEIGHT,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            paddingLeft: 430,
            paddingRight: 380,
          }}
        >
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              flexDirection: "row-reverse",
              justifyContent: "center",
              alignContent: "center",
              maxWidth: 840,
              columnGap: 18,
              rowGap: 6,
              fontFamily: "Tajawal",
              fontSize,
              fontWeight: 700,
              color: ACCENT,
              lineHeight: 1.4,
            }}
          >
            {title
              .split(" ")
              .filter(Boolean)
              .map((word, i) => (
                <div key={i} style={{ display: "flex" }}>
                  {word}
                </div>
              ))}
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: 70,
            bottom: 90,
            width: 160,
            height: 160,
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#ffffff",
            border: `6px solid ${GOLD}`,
            overflow: "hidden",
          }}
        >
          {logoDataUri ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={logoDataUri}
              alt=""
              width={160}
              height={160}
              style={{ objectFit: "cover", width: "100%", height: "100%" }}
            />
          ) : (
            <div
              style={{
                fontFamily: "Tajawal",
                fontSize: 60,
                fontWeight: 700,
                color: ACCENT,
                display: "flex",
              }}
            >
              {(post?.source ?? "س").charAt(0)}
            </div>
          )}
        </div>
      </div>
    ),
    {
      width: WIDTH,
      height: HEIGHT,
      fonts: [
        {
          name: "Tajawal",
          data: tajawalBold,
          weight: 700,
          style: "normal",
        },
      ],
      headers: {
        "Cache-Control": "public, max-age=86400, s-maxage=31536000, immutable",
      },
    },
  );
}
