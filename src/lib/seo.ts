import type { Metadata } from "next";
import type { StaticImageData } from "next/image";
import { site } from "@/data/site";

export const defaultTitle = `${site.name} · Photography & film studio, Sri Lanka`;

/** Per-page title, description, canonical URL, Open Graph and Twitter card in one call.
 *  Without `image`, the site-wide card (app/opengraph-image.png) is used. */
export function pageMeta({
  title,
  description,
  path,
  image,
}: {
  title?: string;
  description: string;
  path: string;
  image?: StaticImageData;
}): Metadata {
  const fullTitle = title ? `${title} · ${site.name}` : defaultTitle;
  const images = image ? [{ url: image.src, width: image.width, height: image.height }] : undefined;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: fullTitle, description, url: path, siteName: site.name, type: "website", locale: "en_GB", images },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}
