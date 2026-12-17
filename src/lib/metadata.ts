import type { Metadata } from "next";

import { site } from "@/lib/site";

type PageMetadataOptions = {
  title: string;
  ogTitle?: string;
  description: string;
  ogDescription?: string;
  path: string;
  image?: string;
  imageAlt?: string;
  absoluteTitle?: boolean;
};

/** Build consistent page, Open Graph, and Twitter metadata aligned with site structure. */
export function createPageMetadata({
  title,
  ogTitle,
  description,
  ogDescription,
  path,
  image = "/images/hero-line.jpg",
  imageAlt,
  absoluteTitle = false,
}: PageMetadataOptions): Metadata {
  const resolvedOgTitle = ogTitle ?? `${title} | ${site.name}`;
  const resolvedOgDescription = ogDescription ?? description;
  const resolvedImageAlt = imageAlt ?? resolvedOgTitle;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      url: path,
      siteName: site.name,
      images: [{ url: image, alt: resolvedImageAlt }],
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedOgTitle,
      description: resolvedOgDescription,
      images: [image],
    },
  };
}
