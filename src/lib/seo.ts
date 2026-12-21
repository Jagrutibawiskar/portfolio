import type { Metadata } from "next";
import { site } from "./site";

type Page = { title: string; description: string; path: string; image: string; absolute?: boolean };

/** One place for titles, canonicals and share previews. */
export function pageMeta({ title, description, path, image, absolute }: Page): Metadata {
  const images = [{ url: image, width: 1200, height: 630, alt: title, type: "image/jpeg" }];
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: site.name, locale: "en_IN", url: path, title, description, images },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export const breadcrumbs = (trail: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "" }, ...trail].map((t, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: t.name,
    item: `${site.url}${t.path}`,
  })),
});
