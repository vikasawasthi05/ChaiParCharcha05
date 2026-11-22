import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return siteConfig.nav.map((item) => ({
    url: new URL(item.href, siteConfig.url).toString(),
    lastModified: now,
    changeFrequency: item.href === "/events" ? "weekly" : "monthly",
    priority: item.href === "/" ? 1 : item.href === "/events" ? 0.9 : 0.7,
  }));
}
