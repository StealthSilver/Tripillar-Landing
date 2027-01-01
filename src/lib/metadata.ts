import type { Metadata } from "next";

/** From app/opengraph-image.png. Named here because a page's own share details replace the inherited image. */
const images = [
  {
    url: "/opengraph-image.png",
    width: 1200,
    height: 630,
    alt: "Tripillar: from the classroom to the first job. Technical training, internships and campus placement.",
  },
];

/** Title, description, address and share card for one page. */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    // Next.js replaces these whole, so every page needs the full set.
    openGraph: { title, description, url: path, siteName: "Tripillar", locale: "en_IN", type: "website", images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
