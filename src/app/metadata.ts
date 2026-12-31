import type { Metadata } from "next";
import { pages } from "@/content/pages";
import { profile } from "@/content/profile";

export function pageMetadata(path: string): Metadata {
  const { title, description } = pages[path];
  const origin = profile.siteUrl || process.env.FIGMA_PUBLIC_URL;
  const images = [{ url: "/share.jpg", width: 1200, height: 630, alt: `${profile.name} — ${profile.title}` }];
  return {
    title,
    description,
    ...(origin && { metadataBase: new URL(origin), alternates: { canonical: path } }),
    robots: profile.sample ? { index: false, follow: false } : undefined,
    openGraph: { title, description, type: "website", images, siteName: profile.name },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
