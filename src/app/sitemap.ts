import type { MetadataRoute } from "next";
import { getAllDocSlugs, hrefFromSlug } from "@/lib/docs";
import { siteConfig } from "@/lib/site-config";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url.replace(/\/$/, "");
  const now = new Date();
  const docs = getAllDocSlugs().map((slug) => ({
    url: base + hrefFromSlug(slug),
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: slug.length === 0 ? 0.9 : 0.7,
  }));

  return [
    { url: base + "/", lastModified: now, changeFrequency: "weekly", priority: 1 },
    ...docs,
  ];
}
