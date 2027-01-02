import type { Metadata } from "next";

const alts: Record<string, string> = {
  home: "Tripillar: from the classroom to the first job. Technical training, internships and campus placement.",
};

/** The card shown when a link is shared: on WhatsApp, LinkedIn and Facebook through Open Graph, and on X. */
function share({ title, description, path }: { title: string; description: string; path: string }) {
  const name = path === "/" ? "home" : path.slice(1).replaceAll("/", "-");
  // Each page has its own picture in public/og. Its heading is drawn into it, so it needs a new one if the heading changes.
  const images = [{ url: `/og/${name}.jpg`, width: 1200, height: 630, type: "image/jpeg", alt: alts[name] ?? `${title}. Tripillar.` }];
  return {
    openGraph: { title, description, url: path, siteName: "Tripillar", locale: "en_IN", type: "website", images },
    twitter: { card: "summary_large_image", title, description, images },
  } satisfies Metadata;
}

/** Title, description, address and share card for one page. Next.js replaces share cards whole, so every page sets all of it. */
export function pageMetadata(page: { title: string; description: string; path: string }): Metadata {
  return {
    title: page.path === "/" ? { absolute: page.title } : page.title,
    description: page.description,
    alternates: { canonical: page.path },
    ...share(page),
  };
}
